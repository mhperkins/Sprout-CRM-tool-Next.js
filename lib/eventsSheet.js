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
  const meta = await call(`${SHEETS}/${id}?fields=sheets.properties(sheetId,title)`, token);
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
    const cols = Math.max(1, ...(tabs[n] || []).map((r) => r.length));
    requests.push(
      { updateSheetProperties: { properties: { sheetId, index: i, gridProperties: { frozenRowCount: 1 } }, fields: "index,gridProperties.frozenRowCount" } },
      { repeatCell: { range: { sheetId, startRowIndex: 0, endRowIndex: 1 }, cell: { userEnteredFormat: { textFormat: { bold: true } } }, fields: "userEnteredFormat.textFormat.bold" } },
      { autoResizeDimensions: { dimensions: { sheetId, dimension: "COLUMNS", startIndex: 0, endIndex: cols } } },
    );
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
