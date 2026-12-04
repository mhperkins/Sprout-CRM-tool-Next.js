// lib/eventsSheet.js — SERVER ONLY. Writes the events export to ONE Google Sheet.
//
// The Sheet lives in the Sprout Society Team shared drive, folder "CRM Exports", and is
// found by name each time, so every click refreshes the same file (same link). Each tab
// is cleared and rewritten. Uses hello@'s GMAIL_* env token (full drive scope, which the
// Sheets API accepts for writes). Values go in RAW, so a name starting with "=" or "+"
// stays text.

import { accessToken } from "./notify";
import { SHARED_DRIVE_ID, findFolder, createFolder } from "./googleDrive";

const DRIVE = "https://www.googleapis.com/drive/v3";
const SHEETS = "https://sheets.googleapis.com/v4/spreadsheets";
const SHEET_MIME = "application/vnd.google-apps.spreadsheet";
export const EXPORT_FOLDER = "CRM Exports";
export const EXPORT_NAME = "Sprout Events (CRM export)";

async function call(url, token, { method = "GET", body } = {}) {
  const r = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body ? { "Content-Type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = r.status === 204 ? {} : await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${url.split("?")[0]} failed: ${j?.error?.message || r.status}`);
  return j;
}

const q = (s) => s.replace(/\\/g, "\\\\").replace(/'/g, "\\'");

async function findSheet(folderId, token) {
  const query = `name='${q(EXPORT_NAME)}' and mimeType='${SHEET_MIME}' and '${folderId}' in parents and trashed=false`;
  const j = await call(
    `${DRIVE}/files?q=${encodeURIComponent(query)}&corpora=drive&driveId=${SHARED_DRIVE_ID}&includeItemsFromAllDrives=true&supportsAllDrives=true&fields=files(id)&pageSize=1`,
    token,
  );
  return j.files?.[0]?.id || null;
}

// ── Layout ────────────────────────────────────────────────────────────────────
// Filters on every header, frozen Date/Day/Event, striped rows, status colors,
// currency columns, and +/− column groups. Applied by header name, so a column
// that isn't in the table is simply skipped. Rebuilt from scratch on every export.

const INK = { red: 3 / 255, green: 0, blue: 0 };
const WHITE = { red: 1, green: 1, blue: 1 };
const rgb = (hex) => ({ red: parseInt(hex.slice(1, 3), 16) / 255, green: parseInt(hex.slice(3, 5), 16) / 255, blue: parseInt(hex.slice(5, 7), 16) / 255 });
const FROZEN_COLS = 3; // Date, Day, Event
// Sheets merges column groups that touch, so each group's first column stays outside it as an
// always-visible lead (Start, Host, Attendance, Rental fee, Dates waiting) and the rest fold behind +/-.
const GROUPS = [
  { label: "When and where", cols: ["Start", "End", "Location"] },
  { label: "Host contact", cols: ["Host", "Host email", "Host phone", "Organization"] },
  { label: "Numbers", cols: ["Attendance", "Attendance from", "First-timers", "Emails collected", "Artists", "Members who came", "Dues collected ($)"] },
  { label: "Money", cols: ["Rental fee ($)", "Rental paid"] },
  { label: "Admin", cols: ["Dates waiting for approval", "Host portal", "CRM id"], collapsed: true },
];
const STATUS_COLORS = { Upcoming: "#D9EEF3", Completed: "#ECECEA", Pending: "#FDF1B8", Cancelled: "#F9D3E8" };
const CURRENCY = ["Dues collected ($)", "Rental fee ($)"];

function resetRequests(sheetId, prev) {
  if (!prev) return [];
  const out = [];
  if (prev.basicFilter) out.push({ clearBasicFilter: { sheetId } });
  (prev.bandedRanges || []).forEach((b) => out.push({ deleteBanding: { bandedRangeId: b.bandedRangeId } }));
  for (let k = (prev.conditionalFormats || []).length - 1; k >= 0; k--) out.push({ deleteConditionalFormatRule: { sheetId, index: k } });
  [...(prev.columnGroups || [])].sort((a, b) => b.depth - a.depth)
    .forEach((g) => out.push({ deleteDimensionGroup: { range: { ...g.range, sheetId } } }));
  return out;
}

function layoutRequests(sheetId, index, rows) {
  const header = rows[0] || [];
  const nRows = Math.max(rows.length, 2);
  const nCols = Math.max(1, header.length);
  const col = (name) => header.indexOf(name);
  const body = (c) => ({ sheetId, startRowIndex: 1, endRowIndex: nRows, startColumnIndex: c, endColumnIndex: c + 1 });
  const out = [
    { updateSheetProperties: { properties: { sheetId, index, gridProperties: { frozenRowCount: 1, frozenColumnCount: Math.min(FROZEN_COLS, nCols) } }, fields: "index,gridProperties.frozenRowCount,gridProperties.frozenColumnCount" } },
    { addBanding: { bandedRange: { range: { sheetId, startRowIndex: 0, endRowIndex: nRows, startColumnIndex: 0, endColumnIndex: nCols }, rowProperties: { headerColor: INK, firstBandColor: WHITE, secondBandColor: rgb("#F4F4F2") } } } },
    { repeatCell: { range: { sheetId, startRowIndex: 0, endRowIndex: 1 }, cell: { userEnteredFormat: { textFormat: { bold: true, foregroundColor: WHITE }, verticalAlignment: "MIDDLE" } }, fields: "userEnteredFormat(textFormat,verticalAlignment)" } },
    { setBasicFilter: { filter: { range: { sheetId, startRowIndex: 0, endRowIndex: nRows, startColumnIndex: 0, endColumnIndex: nCols } } } },
  ];
  CURRENCY.map(col).filter((c) => c >= 0).forEach((c) => out.push({ repeatCell: { range: body(c), cell: { userEnteredFormat: { numberFormat: { type: "CURRENCY", pattern: "$#,##0" } } }, fields: "userEnteredFormat.numberFormat" } }));

  const status = col("Status");
  if (status >= 0) Object.entries(STATUS_COLORS).forEach(([text, hex]) => out.push({ addConditionalFormatRule: { index: 0, rule: { ranges: [body(status)], booleanRule: { condition: { type: "TEXT_EQ", values: [{ userEnteredValue: text }] }, format: { backgroundColor: rgb(hex) } } } } }));
  const paid = col("Rental paid");
  if (paid >= 0) out.push({ addConditionalFormatRule: { index: 0, rule: { ranges: [body(paid)], booleanRule: { condition: { type: "CUSTOM_FORMULA", values: [{ userEnteredValue: `=OR(${colLetter(paid)}2="No",ISNUMBER(SEARCH("unpaid",${colLetter(paid)}2)))` }] }, format: { backgroundColor: rgb("#FAD4D4"), textFormat: { bold: true, foregroundColor: rgb("#B00020") } } } } } });

  out.push({ autoResizeDimensions: { dimensions: { sheetId, dimension: "COLUMNS", startIndex: 0, endIndex: nCols } } });

  GROUPS.forEach((g) => {
    const idx = g.cols.map(col).filter((c) => c >= 0).sort((a, b) => a - b).slice(1);
    if (!idx.length) return;
    const range = { sheetId, dimension: "COLUMNS", startIndex: idx[0], endIndex: idx[idx.length - 1] + 1 };
    out.push({ addDimensionGroup: { range } });
    if (g.collapsed) out.push({ updateDimensionGroup: { dimensionGroup: { range, depth: 1, collapsed: true }, fields: "collapsed" } });
  });
  return out;
}

function colLetter(i) {
  let s = "";
  for (i += 1; i > 0; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + ((i - 1) % 26)) + s;
  return s;
}

/**
 * Write { tabName: rows[][] } to the export Sheet. Returns { id, url }.
 */
export async function writeEventsSheet(tabs, { exportedAt = new Date() } = {}) {
  const token = await accessToken();
  const folder = (await findFolder(EXPORT_FOLDER, SHARED_DRIVE_ID, token)) || (await createFolder(EXPORT_FOLDER, SHARED_DRIVE_ID, token));
  let id = await findSheet(folder, token);
  if (!id) {
    const made = await call(`${DRIVE}/files?supportsAllDrives=true&fields=id`, token, {
      method: "POST", body: { name: EXPORT_NAME, mimeType: SHEET_MIME, parents: [folder] },
    });
    id = made.id;
  }

  // Make sure each tab exists, and drop the default "Sheet1" once ours are there.
  const names = Object.keys(tabs);
  const meta = await call(`${SHEETS}/${id}?fields=sheets(properties(sheetId,title),bandedRanges(bandedRangeId),conditionalFormats,columnGroups(range,depth),basicFilter)`, token);
  const old = new Map((meta.sheets || []).map((s) => [s.properties.title, s]));
  const have = new Map((meta.sheets || []).map((s) => [s.properties.title, s.properties.sheetId]));
  const adds = names.filter((n) => !have.has(n)).map((title) => ({ addSheet: { properties: { title } } }));
  if (adds.length) {
    const res = await call(`${SHEETS}/${id}:batchUpdate`, token, { method: "POST", body: { requests: adds } });
    (res.replies || []).forEach((r) => r.addSheet && have.set(r.addSheet.properties.title, r.addSheet.properties.sheetId));
  }
  // Any other tab (the default Sheet1, the old Nights tab) goes: this file is overwritten on every export.
  const strays = [...have.entries()].filter(([t]) => !names.includes(t));

  await call(`${SHEETS}/${id}/values:batchClear`, token, { method: "POST", body: { ranges: names.map((n) => `'${n}'`) } });
  await call(`${SHEETS}/${id}/values:batchUpdate`, token, {
    method: "POST",
    body: { valueInputOption: "RAW", data: names.map((n) => ({ range: `'${n}'!A1`, values: tabs[n] })) },
  });

  const requests = [];
  names.forEach((n, i) => {
    const sheetId = have.get(n);
    requests.push(...resetRequests(sheetId, old.get(n)), ...layoutRequests(sheetId, i, tabs[n] || []));
  });
  strays.forEach(([, sheetId]) => requests.push({ deleteSheet: { sheetId } }));
  await call(`${SHEETS}/${id}:batchUpdate`, token, { method: "POST", body: { requests } });

  // Last export time, shown in Drive's file details.
  const stamp = exportedAt.toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" });
  await call(`${DRIVE}/files/${id}?supportsAllDrives=true`, token, {
    method: "PATCH", body: { description: `Exported from the Sprout CRM ${stamp} ET. Overwritten on every export: don't edit here.` },
  }).catch(() => {});

  return { id, url: `https://docs.google.com/spreadsheets/d/${id}/edit` };
}
