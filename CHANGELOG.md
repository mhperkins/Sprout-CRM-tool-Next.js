# Sprout CRM Next — Changelog

---

## 2026-12-29 (later): Artists Way Group booked, all 14 Sundays

Effort: low. No app code; CRM data and the Sprout HQ calendar.

- **Why:** Max's call with Julia Bartley settled the schedule, price, and promotion for the Artist's Way series.
- **Dates:** 14 Sundays, 1 to 3pm, 1/10 to 5/2/2027. The original 7 were moved from 11am to 1pm, and 7 more were added through the app's booking code. Off 2/21, 2/28, 3/28, and 5/9. 5/16 is a calendar-only hold for a rain date.
- **Fixed:** the 1/24 session was saved as 1:00am. The event page and portal still showed 11am. Julia wasn't linked to the event.
- **Rental:** $560 total, in two $280 installments due 1/10 and 5/16. Max sent the invoice and the portal link.
- **Next:** 1/4, check that the flyer and signup link are in. 1/5, draft personal invite emails to all past participants.

## 2026-12-29: Hieroglyphics Mixer Event set up for January 9

Effort: low. No app code; CRM data, the Sprout HQ calendar, and Gmail.

- **Why:** Max met with Idean and Amy of Hieroglyphics, an art community, and confirmed their open projector event at Sprout.
- **Event:** Saturday 1/9/2027, 2 to 6pm, about 50 people, up to 10 presentations. Hosted by Partner. Free, with optional RSVP donations split 50/50.
- **CRM:** new organization, two contacts, the event with call notes and a 6-item checklist, a prefilled host portal, and a 1/4 follow-up. Amy's last name is a placeholder.
- **Calendar fix:** the existing hold was saved in Pacific time (4 to 9:30pm ET). It is now 1 to 6:30pm ET, renamed, and linked to the event, so later date edits in the CRM move it.
- **Email:** Claude drafted the portal link email; Max edited and sent it on 12/29. The Gmail connector had wrapped the link in an expiring Google redirect, so Claude restored the real link before it went out.

## 2026-12-17: Awestruck thank-yous and surveys sent

Effort: medium. No app code; survey invites, Gmail, Instagram DMs and the master Sheet.

- **29 personal survey links** for The Awestruck Collective (12/13): 21 attendees, 7 artists, and a host survey for Aalisha. Pratima got the artist survey only. Audrey Black has no contact info yet.
- **Sent from maxperkins@:** 23 thank-you emails (Max sent Zach's; Claude sent the other 22 after inspecting the first). Attendee emails include the Discord invite. No bounces at first check.
- **Sent from @sproutsocietyorg:** 6 Instagram DMs to the artists with no email (buddhababy, Ishika, Nick Loud, Blue Cows, Cyrethe, Ariel Bold). No Discord invite (all already in the server); each ends with an invite to host. Ariel's pending message request was accepted first, with Max's OK.
- **Master Sheet:** two new tabs, "Awestruck Thank-You: Attendees" and "Awestruck Thank-You: Artists", with each person's link and how it was sent. All 29 invites marked sent.
- **Decided:** keep the private survey (it collects more than a Google review). About a week after replies come in, send every respondent their own words to paste into Google, or ask for a star rating.

## 2026-12-14 (later): Awestruck recap, new contacts, and the master list sorted by event

Effort: low. No app code; CRM data and the master sign-in Sheet.

- **Awestruck recap (12/13):** 22 door check-ins on `/awestruck.html` (23 rows; Claire Biles signed in twice), all between 4:16 and 5:59pm. QR scans that day: check-in 31, program 5, About Aalisha 1, host form 1. Only Candice Wu was already in the CRM.
- **Awestruck event outcomes:** headcount 22, emails collected 22, rental fee $100, paid (date blank). The 22 people are on the event's People list as confirmed.
- **21 new Community contacts** (tag `awestruck_2026_12_13`, how heard "Awestruck Invitees", warm, 12/13 touchpoint): 20 attendees + Pratima Mani (Showcase). Candice Wu merged (email fixed to cw4115@nyu.edu).
- **Winter Reading (12/10):** headcount 12, typed by Max (no sign-ins were made).
- **Master list Sheet** (`1WlbcQHX…`): backup tab "Master List (backup 2026-12-14)" made first; then the Master List was rewritten by event, newest first (Awestruck, Vol. 5, Vol. 4, Vol. 3, Vol. 2, Happy Hour, Game Night, Show n Tell 5/19, Forms only), performers before attendees, yellow group header rows. Added the 16 missing Vol. 5 sign-ins, the Awestruck group (9 performers incl. Audrey Black + 21 attendees), and every Sprout N Tell lineup from the event pages and program entries.
- **Max's calls on lineups:** Mara, Javey, and Alexandra are not 5/19 artists; Cody Naka, Moonwater, Sefriyel, and Candice did not perform at later shows; Greg Smith, Ian Lavely, and Alex Lo Grasso did perform (old "don't include" flags cleared). Assumption to confirm: Cody Naka stays a 5/19 artist.

## 2026-12-14: YACS workshops set up (BrooklynYAS / CAMBA)

Effort: low. No app code; CRM data, Sprout HQ calendar, and a Gmail draft.

- **Why:** Max met Nyrie Smith (CAMBA Brooklyn Coalition) to lock in YACS (Young Adult Art Collective and Showcase), a free 13-week art workshop series for LGBTQI+ young people ages 13 to 35.
- **Event `evt_yacs_workshops_2027`:** 13 Thursdays, 2/4 to 4/29/2027, 5 to 7pm, Hosted by Partner, Nyrie linked, meeting recap in the notes. All 13 dates are on the Sprout HQ calendar as confirmed booking dates; **2/25 is a 3 to 5pm hold** ("[HOLD] YACS Workshops") because of the open house, pending BrooklynYAS's call (3 to 5pm or skip).
- **Portal** created for Nyrie (logos for the flyer, Files and Links for the flyer and registration form); Max filled in the basics. Audience reads "Open to the public" while eligibility is 13 to 35 LGBTQI+ (flagged).
- **Nyrie's record:** old follow-up closed, meeting logged, next actions 12/15 (send portal link, ask Danielle for the storage consent form) and 1/5 (2/25 decision, subcommittee invite, flyer + form).
- **Draft email** to Nyrie in maxperkins@ explaining the portal; one leftover "YAKS" for Max to fix by hand before sending.
- Name corrected from "YAKS" to "YACS" everywhere, including the event id (first made as `evt_yaks_workshops_2027`, then moved; slots, portal, notes, and calendar entries repointed).

## 2026-12-13 (latest): Ariel Bold added; full Awestruck lineup on slideshow and program

Effort: low. Merge `ea81a70` (worktree `awestruck-ariel`, removed).

- Ariel Bold sent her program entry (Art). Program page: full cards (bio, Tip, Instagram) for Nick Loud, Ariel Bold, and Cyrethe Studio; the Vendors section is now **Art & Vendors**. TV deck = 9 slides: Music & Vendors split into **More Music** (Nick Loud, Blue Cows) and **Art & Vendors** (`tv-slides/awestruck-art.html`: Ariel Bold, Cyrethe Studio); Also Performing is now only Comedy: Audrey Black (no program entry yet).
- Checked: all 9 names (Aalisha, buddhababy, Blue Cows, Nick Loud, Pratima Mani, Ishika Muchhal, Audrey Black, Ariel Bold, Cyrethe Studio) appear on both. Rendered at 1920x1080 and 390px.

## 2026-12-13: Blue Cows on the Awestruck program and slideshow

Effort: low. Merge `a17cab1` (worktree `program-blue-cows`, removed).

- Blue Cows sent their program entry. Program page card now has their bio + Instagram (@bluecows.band). TV: added to the Music & Vendors slide (now 3 cards: Nick Loud, Blue Cows, Cyrethe Studio); Also Performing drops its empty Music column (Comedy: Audrey Black | Vendors: Ariel Bold). Rendered at 1920x1080 and 390px.

## 2026-12-13: Sav x Jax removed (not playing)

Effort: low. Merge `87bf1f8` (worktree `remove-sav-jax`, removed).

- Took Sav x Jax off the TV deck's Also Performing slide (now Blue Cows | Audrey Black | Ariel Bold) and off the program page (`sprout-sign-in.html?welcome`).

## 2026-12-13: Venmo copy tweak + Music & Vendors TV slide

Effort: low. Merges `9cf4781` (`awestruck-venmo-copy`) and `9e72e3e` (`tv-awestruck-new`), worktrees removed.

- `/awestruck.html`: the check-in screen no longer links Venmo; it says "Tickets are $10, with the Venmo link on the next page." The Pay $10 on Venmo button after check-in stays.
- TV deck: new **Music & Vendors** slide (`tv-slides/awestruck-more.html`, after Comedy) from two new program entries: Nick Loud (@nloud127) and Cyrethe Studio (@cyrethe.studio), initials tiles since neither sent a photo. Both came off Also Performing (now Sav x Jax, Blue Cows | Audrey Black | Ariel Bold). Deck = 8 slides. Rendered at 1920x1080 and 951x877; verified live.

## 2026-12-13: $10 Venmo ticket link on the Awestruck check-in page

Effort: low. Merge `fda884e` (worktree `awestruck-ticket`, removed).

- `/awestruck.html`: the intro line now says tickets are $10 on Venmo (linked), and after check-in a blue box with a **Pay $10 on Venmo** button sits above See tonight's program. Both go to `venmo.com/u/aalishajai`. Verified live.

## 2026-12-13: Vendors on the Also Performing slide

Effort: low.

- The TV "Also Performing Tonight" slide is now three equal columns: Music (Sav x Jax, Blue Cows, Nick Loud), Comedy (Audrey Black), Vendors (Cyrethe, Ariel Bold). Names shrank slightly to fit a third (3.9vw).

## 2026-12-13: Other Awestruck acts on the program page

Effort: low.

- Program page adds name-only cards (yellow initials tile) for the acts with no program entry: Sav x Jax, Blue Cows, Nick Loud (Music), Audrey Black (Comedy), and a new Vendors section: Cyrethe, Ariel Bold.
- The TV "Also Performing Tonight" slide now spells **Sav x Jax**, matching the printed sign and flyer.

## 2026-12-13: Get involved on the program page

Effort: low.

- The program page (`sprout-sign-in.html#panel-welcome`, reached by the program QR and after door sign-in) now ends with the same Get involved section as the Awestruck check-in page: Host an event, Submit your work, @sproutsocietyorg, Discord. It replaces the "Leave your email" call-for-submissions blurb. Checked at 390px.

## 2026-12-13: Also Performing Tonight slide

Effort: low.

- New TV slide `tv-slides/awestruck-also.html`, after the Comedy slide: names only, for the acts with no program entry yet. Music: Sav & Jax, Blue Cows, Nick Loud. Comedy: Audrey Black. It carries the same program QR. The deck is now 7 slides.
- When one of them sends the program form, move them onto a full card slide and drop their name here.

## 2026-12-13: No suggested donation on the Awestruck check-in

Merge `a1f1d23` (worktree `checkin-no-donation`). Effort: low.

- The event is ticketed, so the suggested donation block and Stripe link came off `/awestruck.html`. After check-in, people see the program button and the get-involved links.

## 2026-12-13 (later): Awestruck check-in page + program QR on the title slide

Merges `00c1aff` (worktree `awestruck-checkin`) and `29720d5` (worktree `tv-title-qr`). Effort: low.

- New check-in page **`/awestruck.html`**, a copy of the Winter Reading one: name + email, Source `awestruck` in the kiosk Sign-ins sheet, then **See tonight's program**, suggested donation (same Stripe link), and get-involved links.
- New tracked QR `new-sprout-sign-in-2026-awestruck-check-in` (group Awestruck Collective) → `/awestruck.html`; PNG `Downloads\awestruck-check-in-qr.png`.
- Title slide now carries two QRs side by side: About Aalisha and Tonight's Program.

## 2026-12-13: TV deck and program for The Awestruck Collective

Merge `b1cb6d3` (worktree `tv-awestruck`). Effort: medium.

- New TV deck, 6 slides: title slide with Max's flyer (Picture1.png) and a QR to About Aalisha, then Tonight's Music (Aalisha, buddhababy) and Tonight's Comedy (Pratima Mani, Ishika Muchhal) from the event's program entries, then Our story, Host and Showcase.
- The two program slides use a two-row grid (bios auto-size to 61px at 1080p).
- New QR group **Awestruck Collective** (`awestruck-collective-2026`): `new-sprout-sign-in-2026-awestruck-program` goes to the program (sign-in skipped) and `new-sprout-sign-in-2026-awestruck-about-aalisha` goes to aalishamusic.com. PNGs saved in Downloads.
- The door sign-in page's program (`#panel-welcome`) now shows the Awestruck lineup instead of Vol. 5. Checked at 390px with no sideways scroll.
- Why: Aalisha's album release show is tonight, 4 to 8pm.

## 2026-12-10: QR tracker groups for the Winter Reading and call for submissions

No app code. Effort: low.

- Both Drawers codes (check-in page and drawerslit.com) moved into a new QR dashboard group, Drawers Winter Reading.
- The call-for-submissions code moved into its own group, Call for Submissions.
- Scans are keyed by code id, so printed and on-screen QRs are unchanged.

---

## 2026-12-10: TV slideshow round 3 (Showcase slide last)

Merge of `tv-submit-last` (`a92bdd6`). Effort: low.

- The submissions slide is now titled "Showcase at Sprout Society", with the subheader "Scan below to feature on our music and art showcases coming up in 2027!", and plays last.
- Deck order: The Winter Reading, Our story, Host, Showcase.

---

## 2026-12-10: TV slideshow round 2 (Drawers website QR + call for submissions)

Merge `f5e2321` (`tv-drawers-submit`: `56171fb`). Effort: low.

- **Winter Reading slide:** the QR now goes to Drawers' website (drawerslit.com) instead of the check-in page.
- **New slide:** "Show your art at Sprout Society", a call for submissions for future showcases, QR to `/submit`.
- **QR tracker:** both Drawers codes now sit in their own group, Drawers Winter Reading.
- Deck order: The Winter Reading, Show your art, Our story, Host.

---

## 2026-12-10: TV slideshow for The Winter Reading

Merge `80d634e` (`winter-reading-tv`: `4b4f1fd`, `f76832f`). Effort: low.

- **Why:** the TV deck still showed the Sprout N Tell Vol. 5 program; tonight is Drawers Literary Club's Winter Reading.
- **New first slide:** Drawers' flyer from the event portal, a short description of the night, and the check-in QR.
- **Removed:** the Vol. 5 welcome, Buzzkill and 7 lineup slides, plus the Russell birthday fundraiser slide (over). Deck is now 3 slides: The Winter Reading, Our story, Host.

---

## 2026-12-10: Winter Reading check-in page with a Stripe donation link

Merge `aaa77dd` (`drawers-signin`: `9695dc0`, `65403b1`, `b24a730`). Effort: low.

- **Why:** Drawers Literary Club's Winter Reading (Drawers' Holiday Reading) is tonight, and Max wanted a check-in page made for it instead of the door sign-in.
- **New page `/winter-reading.html`:** welcome text for The Winter Reading, presented by Drawers Literary Club at Sprout Society; name + email only. After check-in it shows a suggested donation that keeps programming free (Stripe payment link, customer chooses the amount), then Host an event, Submit your work, Instagram and Discord.
- **Data:** check-ins go to the kiosk Sign-ins sheet with Source `winter-reading` and count toward tonight's Grant Metrics attendance.
- **QR:** tracked code `new-sprout-sign-in-2026-winter-reading` points to the page; PNG saved to Downloads.
- **Unchanged:** the door sign-in page (`sprout-sign-in.html`).

---

## 2026-12-09: Grants, Polish and Outreach rewrite run in Claude Code; the app no longer calls the Anthropic API

Merge `55864d4` (`grants-local`: `692acfd`, `8096f82`). Effort: medium. Ran on Opus 5.5.

- **Why:** an $11.45 Anthropic auto-recharge with no apps in use. The weekly Grants scans (Opus + web search) were the likely spend. Max chose the Career Desk model: do the Claude work in Claude Code on the subscription, import the results.
- **Grants:** weekly pg_cron scans unscheduled; `/api/grants/ai`, `/api/cron/grants-scan`, `lib/grantsScan.js` removed. New `lib/grantsImport.js` + `scripts/grants/*` and the `/grants` skill (scan, score, brief, strategy, draft, polish). Buttons copy the command; the Workspace snapshots Grant Metrics numbers and won't save over Claude's newer copy (Reload).
- **Comms:** `/api/polish`, `/api/outreach-rewrite` and `@anthropic-ai/sdk` removed. New `scripts/comms/*` and the `/comms` skill. Newsletter ✨ Polish saves, copies `/comms polish`, then Load shows Claude's versions; Outreach Messages copies `/comms rewrite`, then Load brings the saved rewrite in (Undo available).
- **Verified:** build; live round trips for every script on throwaway records (deleted). UI not clicked through (login wall).
- **Next:** reload VS Code so the skills load; remove `ANTHROPIC_API_KEY` from Vercel; check the Anthropic console for other callers.

## 2026-12-07 (later): Grants section in the CRM, built on the Career Desk model

Merge `f455af3` (`grants`: `61db757`). Effort: high (shared-data steps: locking `sprout_grants` and linking the 9 grants). Ran on Opus 5.5.

- **Why:** Max wanted the grant finder working again. An audit found two old tools: v1 (`sprout-grant-tool`, the hub) had the search but an `/api/ai` route that spends Sprout's Anthropic key for anyone; v2 (`Grant Tool v2`) had no search and broke at the CRM lockdown. `sprout_grants` was still public. Max chose to rebuild from scratch inside the CRM, Full version, its own sidebar item, weekly scan plus Scan now, Grants in the 9am email, reason required to dismiss. Wireframe `docs/wireframes/2026-12-07_grants-finder.html`.
- **Finder:** Claude Opus 5.5 with live web search, run as two separate jobs (watched funders, new funders) so each stays under the 300s limit; free rules filter; every application link opened live; survivors scored with an angle and eligibility checks; past dismissal reasons feed the next search and scoring. Track / Watch funder / Dismiss.
- **Funders:** the lasting record with a clickable yearly cycle strip, what they fund, eligibility, CRM org link, notes, and a web-researched brief.
- **Pipeline:** Active, Opening soon (watched funders), Submitted and decided, Missed.
- **Workspace:** Intake → Strategy one-sheet → Draft → Sign off; questions with versions, Claude draft and polish, Insert Grant Metrics numbers, chat with full context, Word copy (new dependency `docx`).
- **Rules:** scopes (who may apply), budget, years, deadline window, never-types, what we're looking for; re-check filtered.
- **Data (applied):** migration `sprout_grants_finder` (new tables, all authenticated-only; `sprout_grants` anon access removed, verified; backup `sprout_grants_backup_20261207`); 9 funders created and linked; pg_cron `sprout-grants-scan-watched` / `-new`, Mondays 7:30am ET.
- **9am email:** a Grants section (deadlines within 30 days, Finder openings with new ones flagged, watched funders opening or due this month, skipping year-round ones); the subject mentions new grants and near deadlines.
- **Verified:** five live scans (two runs from the command line, then both runs from Scan now: 1 and 2 minutes), strategy/draft/polish/chat on a throwaway grant, a real brief (Lily Auchincloss excludes mental health programs: call first), all tabs clicked through signed in, chat through real staff auth, console clean. Not clicked: Track, Dismiss, Word copy, 390px.
- **Next (Max):** refine the rules and rethink Intake and Strategy.

## 2026-12-07: Event date edits now have a path onto Google Calendar

Merge `8191425` (`cal-sync-own-date`: `124fee2`). Effort: diagnose medium / fix low.

- **Bug:** Max moved The Intention Circle: A Vision Board Party from 12/12 to Thu 1/7, 6 to 9pm, and Google never got the new date. The Dates bar "This event" fields only change the CRM. Only booking dates with a linked calendar entry sync, and this event had none.
- **Data fix:** approved the event onto the Program Calendar for 1/7, 6 to 9pm. It is now a linked booking date, so later edits move it on Google. No host email.
- **Code fix:** an upcoming one-time event with a date and times but no linked calendar entry shows a "Not linked to the Sprout calendar" note with an **Add to the Sprout calendar** button (same path as Approve).
- Build passes. Not clicked through by Claude (login wall).

## 2026-12-04: Events export Sheet layout

Merge `9131e9b` (`sheet-format`: `112f71f`). Effort: low.

- **Why:** Max wanted the exported Sheet easy to read: filterable columns and a way to hide some.
- **What:** every export sets a filter on each header, freezes the header and Date/Day/Event, stripes rows, colors Status and unpaid rentals, formats money columns, and adds +/- column groups (each group's first column stays visible because Sheets merges touching groups; Admin starts folded).
- **Verified:** two live exports read back; build passes.

## 2026-12-03 (later): Export one row per night, Space use type, attendance counts everyone in the space

Merge `9b6dee5` (`space-use-export`: `bdbafb4`, `bc410db`). Effort: medium.

- **Why:** Max wanted every night listed on its own row, rehearsals kept apart from events, and grant attendance to show everyone who used the space.
- **Export:** one Events tab, one row per night (repeating series through today + 90 days); no Repeats column; the Nights tab is removed on the next export.
- **Space use:** new event Type (`kind: space_use`, JSONB-only) picked in the event page header. A space-use series is one row in the export with its date range, session count and totals.
- **Grant Metrics:** attendance, first-timers and missing headcounts now count every night held in the space (events, rentals, space use). Events held stays community events only. Since 5/1: 538 → 853.

## 2026-12-03: Events → Export to Google Sheet

Merge `3ee4038` (`events-sheet-export`: `ea542ca`). Effort: medium.

- **Why:** Max needs the events list as a Google Sheet, a high-level view to share and scan.
- **Button:** "Export to Google Sheet" on the Events page header. One click refreshes ONE Sheet, "Sprout Events (CRM export)", in the Team shared drive (new "CRM Exports" folder) and opens it. Not live: each click overwrites it.
- **Events tab:** one row per event, every status, newest first: status, Hosted by, date, repeats, times, location, host + email + phone, organization, nights held, attendance and first-timer totals, rental fees and paid, dates waiting for approval, host portal link, CRM id.
- **Nights tab:** one row per night held (repeating series one row per date), with attendance and its source (typed, else door sign-ins, same rule as Grant Metrics), first-timers, emails, artists, members, dues, rental fee and paid.
- **Left out by Max's call:** people, checklist, bookings detail, description/notes/recap.
- **Files:** `lib/eventsExport.js`, `lib/eventsSheet.js`, `app/api/events/export/route.js`, `exportEventsToSheet` in `lib/services.js`; `lib/googleDrive.js` exports its folder helpers. Uses hello@'s existing Drive token; read-only on the CRM.
- **Verified:** two runs against live data (31 events, 58 nights) wrote the same file; tabs read back; build passes. Button not clicked by Claude (login wall).

---

## 2026-12-02: "Something else" fill-in box, private event threads on Discord, Clyx, Bolo moved

Merge `a2be562` (`program-role-other`: `10b6776` + `8e989cd`). Effort: low.

- **Why:** Aalisha's Awestruck lineup has comedians and vendors, and "Something else" told us nothing about what they do.
- **Program form + `/submit`:** picking "Something else" opens a box ("What is it? (comedy, jewelry, prints...)", 80 characters), saved as `role_other`. It's dropped when another role is picked. On `/submit` it saves in step 1 and is locked in step 2 like the role.
- **Where it shows:** new `roleLabel()` in `lib/programForm.js` (re-exported by `lib/showcaseForm.js`) puts their words in place of "Something else" in the CRM Program bar, the Showcase queue, both alert emails and the Copy-as-text exports.
- **Discord (no app code):** forum posts can't be private, so `#event-communications` is now a TEXT channel (1577740064396542076) with one private, staff-invite-only thread per event. Each participant gets a member overwrite (view, send in threads, attach, react; no channel posts, no new threads). First thread "Awestruck Show 12/13" with Aalisha, Nick Loud, Colin O'Brien, buddhababy323, Ishika, Ariel, PM (unconfirmed Pratima Mani) and Max. The old forum is `#event-communications-old`.
- **Data:** `org_clyx` + `ind_margot` created after Max's intro call (Clyx = friendship app with 26,000 community hosts; Sprout has no budget, fit is host/venue); follow-up Wed 12/9 11:30am ET. Build a Bolo workshop (12/17) date removed by Max, set Pending, kept for rescheduling via its portal; checked off the Sprout HQ calendar.
- **Verified:** build passes; sanitize and label logic tested on both forms. Neither form clicked through by Claude.

---

## 2026-12-01: Giving Tuesday donor email + Quick Hit quotes and photos

Merges `1dc789a` (`giving-tuesday-email`) + `f931b3d` (`body-button`). Effort: medium.

- **Why:** Danielle's one-off Giving Tuesday letter needed two offset testimonials and photos mid-body, which Quick Hit couldn't do.
- **Quick Hit body syntax:** `> ` lines render as an indented italic quote with a green left bar, `> — Name` as the credit; `![alt](URL)` alone on a line renders a full-width photo; `## ` renders a bold subheading. A blank heading is skipped when the body has text. Plain copy renders unchanged.
- **The email:** draft `nl_dec_2026_giving_tuesday`, wording exactly as written. Header photo Crowd 3, Crowd too under the testimonials (Drive coverage folder, cropped 3:2, uploaded to `newsletter-images/oneoff/`). Give to the Seed Fund buttons + footer Donate → `givebutter.com/RJE34`.
- **Body button (`f931b3d`, Max's follow-up):** `[[Button text]](URL)` alone on a line renders a pink button. Used for a third Give to the Seed Fund button between the testimonials and the second photo.
- **Permissions checked:** Isabella Paris and The Bar Nun Life both chose share-with-name on their impact surveys.
- **Export:** `virtual-agency/employees/Communications/deliverables/2026-12-01_giving-tuesday-email.html` for Campaign Monitor (Sprout-Community + Sprout-Donors). Max sends.

---

## 2026-11-24: One submission form, Links panel, Nyrie/CAMBA

Merges `52f5f2d` (`quick-links`) + `27adcef` (`submit-form`); migration `sprout_showcase_started_step`. Effort: medium.

- **Why:** showcase, call for submissions and the gallery open call were three forms and three lists. Max: "we just want people's submissions," then decide which event fits. He also wanted the email captured even when someone doesn't finish.
- **One two-step form at `/submit`:** step 1 (what you do, name, email) saves a Started row with a private token; step 2 (description required, links/uploads/Instagram/phone/notes optional) finishes it and alerts Max. `/showcase` and the old open-call gallery link redirect to `/submit`.
- **Reminders:** day 3 and day 14 to anyone who stopped after step 1, from the existing 15-minute cron (10am to 8pm ET), claim-first, one email per due point.
- **CRM:** Showcase tab renamed Submissions; new Started tab with a manual, create-only Add to mailing list (Max chose manual for spam reasons), Copy their finish link, Delete. Gallery (open call) tab, the `/submit` sign-up list and their code removed. Joseph Acosta, Beth Graybill and Zach Seals moved into Started with no auto reminders.
- **Links panel:** floating 🔗 Links button on every CRM page with the general links staff send (Discord, Get involved, Instagram, Host an event, Submit your work).
- **Data:** Nyrie Smith + CAMBA created with the 13-week LGBTQ+ youth arts workshop meeting; Day Board tasks for Nyrie (11/30), Instagram bio links (11/30) and Aris (12/4).
- **Verified:** build passes; local production checks of every API path (hostile fields ignored, foreign files stripped, double finish safe, redirects); reminder timing tested on backdated rows; form screenshotted at 1200 and 390px with no sideways scroll; live `/showcase` → `/submit`. CRM queue not clicked through (login wall). Test rows deleted; three test alerts went to maxperkins@.

---

## 2026-11-19: Inbox › Email padding and overflow fix

Merge `30a420c` (branch `inbox-padding`, commit `672e2d7`). Effort: low.

- **Why:** Max saw the Email tab run past the screen edge, hiding the row buttons on a narrow window, and the page felt cramped.
- **Cause:** Email was the only view not wrapped in `.page` (no padding, no max width), and `.main` lacked `min-width:0`, so a long no-wrap snippet line widened the row past the viewport.
- **Fix:** `InboxEmail` root is now `page ib`; `.main` gets `min-width:0` (guards every view); rows padded 16/18px with bigger gaps between rows, chips and header; action buttons wrap under the text when narrow.
- **Verified:** build passes. Not clicked through by Claude (login wall).

---

## 2026-11-19: Sidebar 13 to 8, Inbox › Email, Outreach › Protocol

Merge `d5f33c9` (branch `sidebar-merge`). Migration `sprout_inbox_triage` applied. Effort: medium.

- **Why:** step 4 of the streamline plan. Max picked the Lean wireframe (`docs/wireframes/2026-11-19_sidebar-merge.html`) and asked for an inbox he can triage plus the outreach protocol inside the CRM.
- **Sidebar:** Day Board, People, Events, Inbox, Outreach, Impact, Newsletter, Settings. Grouped pages become tabs (`NAV_GROUPS`, `GroupTabs`); view ids unchanged; each group remembers its last tab.
- **Inbox › Email:** both Gmail inboxes (hello@ + maxperkins@) plus logged Instagram outreach replies, one entry per person, last 30 days. Pin, Completed and Ignore save in the CRM only (`sprout_inbox_triage`), never Gmail. Completed reopens when the person writes again; 14 quiet days waiting on them counts as Completed. The 9am email follows the marks. Sidebar badge counts threads waiting on you.
- **Outreach › Protocol:** Run buttons copy the phrase for Claude Code; the playbook reads `docs/guides/ig-outreach-protocol.md` read-only.
- **Not verified by Claude:** live Gmail read (privacy guard) and the UI (login wall).

---

## 2026-11-19: Impact survey reminders sent (102 emails)

Data and email only, no app code. Effort: low.

- **Who hadn't replied (of 139 sent):** hosts 3 of 5, artists 36 of 49 (15 of them DM-only, no email), attendees 82 of 85. Jonathan Winkles had not filled out the host survey (checked invites, answers and Gmail).
- **Sent from maxperkins@ on Max's go (Gmail API, one test inspected first, 0 errors, 0 bounces on the first check):** 101 short reminders, each a threaded reply in the person's original email ("Just a friendly reminder in case you were still interested in filling out our survey. You can find it here."), matched to the original by the person's own survey link. 82 attendees, 17 artists, Cullie Poseria and Jess McAvoy. No "REMINDER:" subject, so Gmail keeps it in the thread.
- **Left out (Max):** Jonathan (asked 11/16 to cancel the QS membership), Beth Graybill, Mara Einson (rehearsals only, will host later), Pat Hopkins and Rachel Long (already did the host survey), DM-only artists.
- **Sauna Hat Workshop host survey:** first made for Maria Chernova, then moved to the real host, **Julia Bartley** ("J B", bartleyjulia@gmail.com). New contact `ind_julia_bartley` (Event Host, warm; wants a weekly 14-week Artist's Way group from Jan/Feb), added to `evt_sauna_hat_workshop`; invite `sinv_julia_bartley_host` sent and marked sent.
- **Instagram DM reminders (same day):** 13 no-email artists got the reminder by DM from @sproutsocietyorg (Ali Joy Jewelry, BENSN, Christina Madrid, Cody Naka, Girlypop(up), Isabella, Jillian Howery, Kali Winkler, Kyle, Maxwell Höuse, Natalya Ixchel, Saint Vintage, Normal Again), each in the chat holding their original survey DM (guard checked their own link before sending). Private accounts (BENSN, Kali, Kyle) reached through the inbox search. Skipped Modern Mystic Studios (= Natasha, replied) and The Bar Nun Life (Cullie emailed). Touchpoints on all 13; Cody Naka's handle saved as `@codynaka`.
- **Decided:** click tracking (log when a personal survey link is opened) is cheap to build but not worth delaying this send; build it if surveys become a regular thing. Open tracking skipped (pixel data is unreliable).

---

## 2026-11-19: Streamline step 1, dead code and newsletter Send to list removed

App code. Effort: low. Merge `12ef617`.

- **Why:** Max asked why the planned tab cleanup never happened. It was step 4 of `docs/plans/2026-11-02_app-streamline-plan.md`; step 1 had also never run, so it went first.
- **Deleted dead code:** unused `DashboardView` (replaced by the Day Board) and `PostSchema`.
- **Newsletter:** Send to list removed from the editor. Test send, the editor and Copy HTML stay; the Send card points to Campaign Monitor.
- **`/api/send`:** test sends only; list mode and the server-side recipient fetch are gone.
- 272 lines removed, build passes. Next: wireframe the merged sidebar (13 items to 8).

---

## 2026-11-19: Instagram outreach, Batch 6 sent, response protocol, CRM synced

Data and docs only, no app code. Effort: medium.

- **Outreach 6 sent:** 14 cold DMs from @sproutsocietyorg with the new video-chat intro. Cenny Ray was cut (Max reaches out himself).
- **New response protocol** in `docs/guides/ig-outreach-protocol.md`: every send and reply is logged on the DM Plan sheet, the Outreach page and the contact or org record together; a response check runs before each outreach session; a meeting gets a prep task the day before and the meeting itself, as CRM next actions and Day Board tasks.
- **CRM synced to the sheet.** The Outreach page had never recorded the Instagram sends. Now 44 sent (6 replied, 2 interested), 28 contacts and 17 orgs got their DM touchpoints, responders are warm, and the 4 holds carry their reason.
- **Meetings:** Ali (@wl_pma) video chat Tue 11/24 at 11:30am, link goes out Mon 11/23. Jules (@gadzucks) offered a visit Tue 12/1, confirm Mon 11/30. All four on the Day Board.
- **Outreach 7 approved:** 10 to send on Max's go. EveryThai, Zep and Charles R. Bullard cut as businesses.

## 2026-11-19: Events through year end, Sing Easy 12/8, Sober Hangout rebuilt

Data only, no app code. Effort: low for the breakdown; max on both diagnose and fix for the deleted event.

- **Breakdown of events from 11/19 to 12/31**, comparing the Program Calendar with the CRM (GGC left out). Queer Social's December dates are cancelled on the calendar.
- **Created Sing Easy, Tue 12/8, 6:30 to 8:30pm** (`evt_sing_easy_20261208`): on the calendar but missing from the CRM. Jess McAvoy linked, Hosted by Partner.
- **The Queer Social Sober Hangout event was deleted** at 10:45am ET (an app DELETE 9 seconds after the page opened, so the Delete event button or the list's Del, both behind a confirm), while Max was trying to remove 12/11. It was not a stale-tab overwrite. **Rebuilt under the same id** with the 8/21, 9/25, 10/30, 11/3 and 11/13 dates, 7 to 10pm, Hosted by Rental, Jonathan Winkles linked, both links, and the flyer (the file and the portal row survived). Status Completed. Lost for good: the 9/5 comms entry and the original description.
- **Attendance:** 15 per night = headcount 75 on the series, with the breakdown in the notes. Grant Metrics still skips repeating series.

## 2026-11-19: Grant Metrics Email list, sign-in emails, Givebutter key fix

Merges `730bba3` + `05c56a5`. Effort: low.

- "Emails collected" (16, Outcomes tiles only) became **Email list**: every unique email in the CRM (3,850), with new contacts in the range below it, not counting the June 9 import of older lists (238 since May 1).
- "Taken at events" now uses each night's door sign-ins when no number was typed (about 91 since May 1).
- Donations read $0 because the Givebutter key reached Vercel with a hidden leading character from a PowerShell pipe. Re-added cleanly and redeployed.

## 2026-11-19: Instagram outreach protocol, new message, follow-backs

Commit `a357d33`. No app code. Effort: medium.

- New guide `docs/guides/ig-outreach-protocol.md` so outreach can continue in any conversation: rules, messages, batch status, send script, finding responders, follow-back refresh.
- New cold intro (Max): short, asks for a 20-minute video chat, scheduling in the DMs. Saved to the Outreach page template.
- Outreach 5 sent 11/9 (13 of 14). Video-chat follow-up sent to the 7 people who liked or answered earlier DMs.
- 58 new follow-backs added to the DM Plan as Outreach 11 to 14; 11 set aside with notes. Cenny Ray left for Max to contact personally (CRM next action).

## 2026-11-19: Donations in Grant Metrics

Merge `08765c9`. Effort: medium.

- New staff-only route reads Givebutter gifts (tickets included, membership dues campaign left out). Grant Metrics shows a Donations box (total, gifts, donors, first-time donors), a by-campaign table, a Donations column by month, and a line in Copy numbers. $12,739 from 74 gifts since May 1.
- `GIVEBUTTER_API_KEY` added to Vercel Production.
- Fix: repeating-event dates (12-Step Fridays) no longer block the door sign-in count for a show on the same night.

## 2026-11-19: Grant Metrics caught up, Member hosts, repeating events counted per date

Merge `e2a940f`. Effort: medium.

- Typed headcounts for every past one-time event; renamed the 10/8 Bar Nun hold to Bar Nun Sober October (it was held). Sober October 10/8 + 10/22 are $60 paid rentals; Bar Nun Happy Hour, Dry Social and the Sauna Hat Workshop are free rentals.
- Memberships: added Queer Social's 10/21 payment and set them to end 11/30 (cancelling as of December); created Gene Wang as a monthly member (10/15 + 11/14), likely paying for 12-Step after Bryce stopped.
- New Hosted by option **Member**. Member-hosted events count toward attendance and get their own count in Grant Metrics and Copy numbers. Sing Easy, Pat's Industry Day and both Queer Social series set to Member.
- Repeating events are no longer left out of Grant Metrics: each held date is its own row with its own numbers (`outcomes.by_date`). Recurrence math moved to `lib/recurrence.js`.

## 2026-11-17: Discord #announcements locked + Russell campaign update

No app code. Effort: low.

- New #announcements channel set to view-only through the bot REST API: everyone can view, read and react; only Staff can post or start threads. Read back to confirm.
- Drafted a short Discord update on the Russell birthday campaign that frames it as bringing back the Seed Fund, not an ask. Max posted it with a 🌱 reaction (Discord has no default reaction outside forums).

## 2026-11-17: Edit a waiting booking date before approving

Merge `6c13867`. Effort: medium.

- Why: a client picked the wrong date; Max wanted to approve with the right date instead of declining and asking for a resubmit.
- `editConfirmedSlot` (`lib/bookingDb.js`) now also edits a waiting (`requested`) slot: calendar clash check, no Google write, slot update, event date (and a one-date event's times) kept in step via `resyncEventDate`'s new `times` option. Approve writes the corrected date to the calendar as before.
- Edit button on waiting dates in the event page Dates bar and the Needs you box.
- Tested on throwaway records against the real DB; cleaned up. UI not clicked through (login wall).

## 2026-11-17: Russell's email into Campaign Monitor + Sprout-Community re-sync

No app code. Effort: low.

- Exported the draft's HTML (`nl_nov_2026_russell_34`) to `virtual-agency/employees/Communications/deliverables/2026-11-17_russell-34-donor-email.html`; Max uploaded it via CM Import HTML.
- Sprout-Community was behind the CRM (Community bucket now 1,323 unique emails vs 1,200 at the June import). Built a fresh CSV (Email, First Name, Last Name), Max imported it: CM list 1,157 → 1,280 active. Donors unchanged.
- Send list: Sprout-Community + Sprout-Donors, 3,250 unique. Max sends.

---

## 2026-11-17: Give button under the header on Russell's email

Merge `7875eea` (branch `top-button`). Effort: low.

- **Why:** Max wanted the "Give for Russell's birthday" button right below the header image too, not only after the letter.
- **Quick Hit:** new optional `topBtn` field (`[Label](URL)`), a centered pink button right under the header image or masthead.
- **Data:** `nl_nov_2026_russell_34` re-read and given `topBtn` (same Givebutter link); HTML rebuilt. Checked at 390px.

---

## 2026-11-17: Russell's 34th birthday donor email (Quick Hit header image, body button, closing)

Merge `ae6f60f` (branch `russell-email`). Effort: low.

- **Why:** Max needed a one-off HTML email in the CRM from Danielle's donor letter PDF with the "Happy Birthday, Russell" image as the header. The Quick Hit had no place for a header image or a button in the middle of the letter.
- **Quick Hit template (`lib/newsletter.js`):** new optional fields `headerImage` (replaces the logo masthead), `preheader` (inbox preview text), `bodyBtn` (a pink `[Label](URL)` button after the body) and `closing` (text after the button). `richText` now renders `**bold**` and `_italic_` in every field. An empty "Next up" block no longer shows. Existing Quick Hit drafts render the same.
- **Data:** draft `nl_nov_2026_russell_34` ("Russell would have been 34 today"), header image in `newsletter-images/oneoff/`, button and footer Donate → `givebutter.com/RJE34` (campaign 769178, live). Checked at 640 and 390px. Not sent.

---

## 2026-11-09: Inbox audit and a daily "Waiting on you" list

Merge `1e5ac25` (branch `inbox-waiting`). Effort: medium.

- **Why:** an audit of hello@ and maxperkins@ (Oct 26 to Nov 9) found people who had waited two weeks for a reply. Max wanted a daily check, not a weekly one, so nobody falls through the cracks.
- **What:** the 9am Today & Tomorrow email gains a "Waiting on you (N)" section and the count in its subject. New `lib/inboxWatch.js` reads both inboxes (last 30 days, read-only) and lists every thread where a real person wrote last 24h+ ago and nobody at Sprout has written to them since. Automated mail is filtered out; website contact-form notifications are read for the real sender. Each entry links to the thread and says whether the person is in the CRM. Archiving a thread in Gmail removes it.
- **Max's calls:** hello@ counts any non-automated person (first built as forms, replies and CRM contacts only; widened after it missed Jessica Hirsh). Lookback 30 days, since a 14-day window had already dropped her.
- **Safety:** a failed inbox check never blocks the calendar email (it shows a one-line note); Gmail rate limits are retried. The email now also sends on days with no calendar events if someone is waiting.
- **Audit follow-through:** replies sent from hello@ to Jenni Pirmann, Jordan Hollender, Vidlain Rios Perez and Quintessential Cardboard Design; Jenni and Jordan added to the CRM with 11/23 check-ins.

## 2026-11-09: Discord set up for public chat and private Sprout N Tell comms

No app code; Discord only. Effort: medium.

- **Layout (Max's calls):** START HERE (#welcome) and COMMUNITY (#introductions, #sprout-chat, #promote-collaborate forum) are public. EVENT PARTICIPANTS is private and holds only the #sprout-n-tell forum: staff start one post per show, and participants are added one by one with full access inside it (reply, attach, react) but no new posts. Partner hosts promote and connect in #promote-collaborate; their logistics stay in the event portal.
- **Fixed:** #sprout-n-tell was visible to all 18 members (its own settings overrode the private category); now hidden from @everyone. #welcome is read-only. #community-events forum and the empty Voice Channels category deleted. grizzlyperks given the Staff role (Administrator).
- **Bot:** the token was reset and the Russell Sprout role made Administrator (Max), so Claude changes roles and permissions through the Discord API with a small script; the Discord MCP has no tools for that. Every change was read back to confirm.
- **No retroactive adds:** people join #sprout-n-tell going forward, show by show.

---

## 2026-11-09: Survey thank-yous sent and logged in the CRM

Merge `beb87e0` (branch `survey-thanks-touchpoint`). Effort: medium.

- **Catch-up sent.** The 15 people who replied before the automatic thank-you went live got it from maxperkins@ (drafts made 11/6, sent 11/9 on Max's go; first one checked, no bounces). Potters In Crime and Maia Baird, who have no email, got the same message by Instagram DM from @sproutsocietyorg.
- **Logged.** All 18 respondents (15 email, 2 DM, plus Salit Cohen's automatic one) have a dated touchpoint.
- **Automatic logging.** After the site sends a thank-you, `logSurveyThanks` (`lib/surveyDb.js`) adds the same touchpoint to the person's contact: the survey link's contact, else one exact email match. It only appends; a failure never blocks the reply.
- **Why:** Max wanted every thank-you to show up in the CRM, not just in Gmail.

---

## 2026-11-09: Portal shows a confirmed date first

Merge `6a8f98e` (branch `portal-confirmed-dates`). Effort: medium.

- **Your dates on the event portal** now opens to the confirmed date and time once an event is set, with a **Request a different time** button that opens the calendar (Max's ask, for Awestruck Collective). Requests and events with no date still open straight to the calendar.
- **Hand-set events count as confirmed.** The portal slots API adds the event's own date when it is upcoming or past, not repeating, and has no confirmed booking dates.
- **No calendar flash:** a short "Loading your dates…" line shows until the first load finishes.
- Verified on Aalisha's real portal on a local build.

## 2026-11-06: Completed events hidden from the Events list

Merge `51ce4a4` (branch `hide-completed`). Effort: low.

- **List view hides completed events** by default (Max's ask). A "Show N completed" toggle brings them back, and the status filter set to Completed still shows them. The calendar is unchanged.

## 2026-11-06: Events page redesign

Merge `5897011` (branch `events-redesign`). Effort: high. Wireframe `docs/wireframes/2026-11-06_events-page-redesign.html`, signed off by Max.

- **Event page = the host portal's dropdown bars.** Dates, Host & details, Links & files, People, Checklist, Program, Gallery, Outcomes. What shows depends on Hosted by and the stage: rentals get no Checklist, Program and Gallery only once used, Outcomes only on past events. One bar opens per stage. Why: a Floorwork rental showed the same 11 tiles as a Sprout N Tell.
- **Edit Event page removed.** Name, status, Hosted by, date, times, location, repeat, description and notes edit in place; checklist templates import from the Checklist bar; "+ Add event" opens a new event page.
- **Communications cut.** Tile, popup and awaiting count gone; the `comms[]` data stays.
- **Booking dates: Edit and Delete.** Hover a confirmed date (tap on a phone). New `editConfirmedSlot` / `removeSlot` in `lib/bookingDb.js` move or remove the Sprout HQ calendar entry too, then keep the event's date list in step. Tested on a throwaway event against the real calendar.
- **Events list.** One Needs you box (date requests, requests with no dates, events with no Hosted by), two stats, Share hosting form button, Hosted by filter, waiting dates as dashed chips on the calendar.

## 2026-11-06: Survey thank-you email from Max's Gmail

Merge `cd0fd35` (branch `survey-thanks-email`). Effort: medium.

- **New automated thank-you.** A person's first survey send triggers `sendSurveyThanks` in `lib/notify.js`: thanks, the /get-involved link and the Discord invite, signed Max, Community Manager. Wired into both paths of `app/api/survey/[token]/route.js` (personal links and shared-link replies).
- **Sent from maxperkins@, not hello@.** `sendEmail` accepts a sender, display name and refresh token; the new `MAX_GMAIL_REFRESH_TOKEN` (same Google client) is in `.env.local` and Vercel Production. Max's call: people should hear from him.
- **Safe by default.** No send for test invites, replies without an email, or edits; a failure is logged and the reply still saves. One live test sent to maxperkins@.
- **Reply line added (merge `901b0a2`).** The email now ends "If you have any questions, you can reply to this email." before the sign-off.
- **Why:** Max wanted every respondent thanked with the same get-involved and Discord asks as the outreach DMs. The 15 earlier respondents get a manual send on Monday 11/9.

---

## 2026-11-06: MCP sees every contact again; hosting + survey status pass

Merge `abffd29` (branch `fix-mcp-paging`). Effort: medium for the status pass, re-tiered to max for the MCP fix because a create could overwrite an existing record. Ran on Opus 5.5.

- **MCP 1,000-row bug fixed (`mcp/server.js`).** `getContacts`, `getOrgs` and `getEvents` made one unpaged request, and Supabase returns at most 1,000 rows, so the MCP saw 1,000 of 3,977 contacts. Updates answered "No contact found" for real ids (the long-standing Natasha / Jess / Anna errors), `check_existing` and search missed people, health reported 1,000, and the create-collision check could miss an existing id so the upsert overwrote it. New `selectAll()` pages by id; `findContact` / `findOrg` query the table by id. Old and new servers compared through real read-only MCP calls; no June import record had been overwritten.
- **Hosting requests gathered and logged.** Six live requests (Othership Sauna Hat Workshop 11/8, CRAFTERNOON 12/5, Intention Circle 12/12, Awestruck Collective 12/13, The Humanhood 1/16, Shradha Sardana's showcase with dates open), all answered by Max and now waiting on hosts. Created `org_othership`, `ind_maria_chernova`, `ind_aalisha_jaisinghani`; touchpoints, next actions and Event Host tags on every host; hosts linked to their events; `evt_tbd` renamed.
- **Survey replies logged.** 17 replies (artists 13 of 49, hosts 2 of 5, attendees 2 of 85); each respondent got a dated survey touchpoint with their quote. Maia Baird's holiday-market interest became a next action (no email on file, reply by IG).
- **Natasha Nesari = Modern Mystic Studios.** Studio website, Instagram, email, vendor touchpoint and Vol. 5 survey invite moved onto `ind_mr3up0m26qfe`; she was added to Vol. 5 People. The now-empty `ind_modern_mystic_studios` is still there (the auto-mode classifier blocked the delete).

---

## 2026-11-06: Approve onto the calendar writes to Google Calendar; event page lists every date

Merge `0914524` (branch `approve-to-calendar`). Effort: medium. Why: Max approved his test booking with the event page's Approve button, which only flipped the status, so nothing reached the Sprout HQ calendar; and the event page showed only the first of his two dates.

- **All three Approve buttons** (event page banner, portal panel, Requests list row) now call `/api/bookings` with `approveEvent`. Waiting date requests are approved and written to the Program Calendar, and the host is emailed. An event with no requests gets its own date and times written instead.
- **No duplicates:** if the calendar already has something at that time (staff often add their own events by hand), the event is approved and no second entry is added; the message says to check it.
- **Repeating series and events with no time** are approved but not written; the message says so.
- **Nothing reaches the calendar = not approved:** the event stays pending and the reason shows.
- **Event page** lists every booking date with Waiting / On calendar / Declined, under the header.
- Tested against the real calendar on two throwaway events (clear night, and a night already booked), then cleaned up.

---

## 2026-11-04 to 11-06: Booking calendar (clients pick dates, staff approve)

Merge `2c462c5` (branch `booking-calendar`, commits `0e25807`, `8e164d4`, `d85d824`, `fce823e`, `2b03e1e`) + migration `sprout_booking_slots`. Effort: high. Ran on Opus 5.5. Why: Floorwork and Queer Social collided on Tue 11/3. Floorwork's dates were only ever a pattern ("Sun to Wed"); the Program Calendar had a Tuesday FW series in October that was cancelled night by night, and no email ever listed their dates.

- **`/book`:** asks "One event or a regular booking?" and "Do you know your dates?" Yes opens the picker; Not yet skips it. A regular booking is tagged `rental` with `hosted_by: rental`.
- **Picker:** the month calendar itself. Click days on and off, one time range for every picked day, Edit time per day. Grey blocks are Program Calendar times with no titles. Clashes show why and are left out. 3 days' notice, about 3 months ahead, nothing past 10pm.
- **Portal "Your dates" section** (open by default): the client's confirmed and waiting dates, everyone else's as Unavailable, click a day or "Ask for dates" to request more, Withdraw a waiting request. The loose date/time fields left Event details.
- **Events page "Booking requests" card:** each date re-checked against the Program Calendar; clashes come unchecked. Approve writes each date onto the Program Calendar as hello@, adds the dates to the CRM event, and sets it Upcoming. Decline takes a note.
- **Emails:** the client gets "We got your request" on every submit and one email when dates are approved or declined. Max gets an alert per request.
- **Table `sprout_booking_slots`** (authenticated-only RLS); public access only through token-scoped service-role routes. New routes `/api/availability`, `/api/portal/[token]/slots`, `/api/bookings`.
- **Floorwork set up:** event `evt_floorwork_rehearsals`, its own portal link (kept out of git; it is the portal's only credential), 13 confirmed dates imported from the FW Rehearsals calendar entries (11/1 to 11/24). Not sent to Mara yet.
- **Review:** `/code-review high` found 10 issues (declined dates landing on the event, portal autosave overwriting dates, double approval, half-failed calendar writes, stale browser saves, `/book` failing when Google is down, midnight ends, uncapped cache, stale recheck, repeat collapsing). All fixed and retested against the real calendar on a throwaway event, then cleaned up.
- **Also:** portal pages set `color-scheme: light`, so dark-mode Macs draw light controls.
- Two preview emails (labelled TEST) went to maxperkins@.

---

## 2026-11-03: Event portal logos, order, and dropdown bars

Merges `06a7185` + `e4a59d5`. Effort: low. Why: the flyer logo card offered only the flower icon, and the page was long.

- **Logos:** the flower icon is replaced by the Sprout Society wordmark, black and white, transparent PNGs (~1900px, upscaled from the 473px newsletter logo). The flower files stay for `/coming-soon`.
- **Order:** Event details, Links, Files, Our logos, More details, Food and drinks.
- **Dropdowns:** every section is a native `<details>` bar, closed by default; contents stay mounted, so autosave is unchanged.
- **Autosave note** above the bars: everything saves automatically, come back any time.
- Verified on a real portal at 1000px and 390px.
- **Final order (merge `86592fe`):** Event details, Links, Our logos, Files, More details. Food and drinks removed from the portal (Max's call); the field stays defined so old answers survive.
- **Logo upload (merge `f123677`):** the built-in logos did not look right to Max, so staff now upload the real files in CRM Settings → Flyer logos (event portal). Stored in `sprout_profile.data.brand_logos`; the portal shows only uploads when any exist, else the built-in pair. No migration.

---

## 2026-11-03: Instagram survey DMs and Outreach Batch 2

No app code. Effort: medium. Instagram + DM Plan sheet + `sprout_survey_invites`.

- **Surveys:** 16 survey DMs sent from @sproutsocietyorg; `sent_at` set on those 16 invites. Max Sibner was cut by Max (sent by mistake, unsent within minutes; invite stays unsent). Three private profiles (Kali, BENSN, Kyle) went through the inbox New message flow.
- **Outreach:** 11 DMs: Jonathan Puente (the last of Outreach 1) plus all of Batch 2. Sent column filled on the DM Plan tab.
- **Cuts:** Beth Graybill (@simsouldon) and Kenzi Parker (@knzparker) left off on Max's call.
- **Rule change:** any account that follows us, org or person, can get an outreach DM (saved to memory). All 23 listed orgs follow us, so the org hold is lifted.
- **Next:** Batch 3 (art orgs and venues) on 11/4, after Max reviews the list.

---

## 2026-11-03: Daily calendar email shows today and tomorrow

App code only. Effort: low. Merge `b016a66`.

- **Why:** Max wanted the automated Sprout CRM email to show both TODAY and TOMORROW events.
- **What:** the 9am ET email (`buildTodayTomorrow` in `lib/dayBoardSummary.js`) now has a Today section and a Tomorrow section, replacing the tomorrow-only reminder. It sends once a day (kind `daily`, keyed by today's date) and skips only when both days are empty. An empty day reads "Nothing on the calendar." The Monday overview is unchanged.
- **No migration:** the send log already allows `daily`.
- **Verified:** rendered against the live Program Calendar for 11/3 and 11/4 (1 + 2 events), build passes. Not sent by Claude; the first real one goes out on the next 15-minute check after deploy.

---

## 2026-11-02: Outreach rebuilt, and the Day Board becomes a checklist

App code, two new tables, CRM data, and scheduled jobs. Effort: high. Merge `162bc23`.

- **Why:** the old Outreach page did no outreach, and Max was not using the Day Board or its emails. Wireframes approved first: `docs/wireframes/2026-11-02_outreach-wireframe.html` and `docs/wireframes/2026-11-02_day-board-checklist-wireframe.html`.
- **Outreach:** Send, Results, and Messages tabs in `components/OutreachPage.jsx`, with 110 people and their batches in `sprout_outreach_accounts` and message templates in `sprout_outreach_messages`. Every button writes to the person's comm log. Add to CRM is the only way into Contacts, and it re-checks the database first. Organizations are left out for now.
- **Comm log:** touchpoints can carry `auto: true`. Button records do not reset cadence or health; real DMs and replies do. The 9 sent DMs were logged on 4 contacts and 5 orgs.
- **Day Board:** a to-do list, oldest first, beside the next 14 days of the Sprout Google calendar. The personal calendar is hidden until toggled. A finished task stays struck through for the day. Weekly bank, categories, hours, and push are gone.
- **Emails:** a Monday overview from 8am ET and a day-before reminder from 9am ET replace the daily recap and Sunday summary. Both list everything on the Sprout calendar.
- **Fixes along the way:** the rewrite route is staff-only and uses the current mission language. The calendar read now handles multi-day and past-midnight events.
- **Jobs:** `sprout-tasks-roll-forward` unscheduled. Tasks stay on the list until done.
- **Removed:** the old Outreach page, `app/api/outreach`, and `lib/md.js`. Max's edited Sprint 01 moved into `virtual-agency/employees/Outreach/sprints/`. A permission check blocked dropping the unused `sprout_outreach_docs` table, so it is still there.
- **Verified:** logic checks, build, two code reviews with all findings fixed, a live calendar read, and live handle matching. 3,975 contacts and 46 orgs unchanged. Max has not clicked through the new pages yet.

---

## 2026-11-02: Guest media upload link, and showcase participants in the CRM

App code, two new tables, and CRM data. Effort: medium for the upload link, high for the contact writes.

- **Upload link:** new public `/media/<token>`, one per event, no sign-in. Guests send photos and video up to 10 GB each. The server opens a resumable Google Drive upload and the browser sends the file straight to Google, so nothing large passes through our server. Files land in the Team shared drive under Guest media uploads, in one folder per event.
- **Why not the portal:** the portal is a host intake form. Pasted links often come back private, so the page checks each one on entry and uploads remove the sharing step.
- **CRM:** new Guest media tile and popup on the event page. One alert email per send. Tables `sprout_media_forms` and `sprout_media_uploads` (authenticated RLS plus grants). No new Google sign-in was needed.
- **Verified:** full flow in real Chrome at 390px on a production build, then a real upload through production after the merge. All test files and rows deleted. One test alert went to maxperkins@.
- **Showcase participants:** 13 new contacts tagged Showcase and linked to Vol. 5 or Pat's Industry Day, Arina Andrle merged into Ari Andrle, Mara Einson added to Industry Day.

---

## 2026-11-02: Instagram DM plan, 122 new prospects, and app audit

Sheet, CRM data, and docs only; no app code or migration. Effort: medium.

- **DM plan:** new DM Plan tab on the IG triage sheet lists every DM with its label (Followup/Survey or Outreach) and batch, in batches of no more than 15.
- **Survey links:** created the 13 missing artist survey links. All 18 load on the live site.
- **Prospects:** added 122 triage accounts as prospects (95 contacts, 27 orgs), tag `ig_outreach_2026_11`, no next actions. Held @robstanleytunes and @simsouldon as likely existing Community contacts.
- **Tests:** sent both DM drafts from @sproutsocietyorg to @_maxwellhenry. The outreach message was rewritten afterward for people who have never interacted with Sprout.
- **Follower check:** 124 of the 143 outreach accounts follow @sproutsocietyorg. The other 19 are marked to skip, because the message thanks them for following.
- **Outreach sent:** 9 of the 11 Outreach 1 DMs went out. A permission check stopped the run before @kyrabowie and @jonathanpuentephoto. Survey DMs have not been sent.
- **Audit:** read-only review of the app. The plan is in `docs/plans/2026-11-02_app-streamline-plan.md`: rebuild Outreach like the Impact Survey, remove Prospects, split out a Mailing list, delete dead code, cut the sidebar from 13 items to 8, and redesign the Day Board. Newsletter loses Send to list and keeps Test send.

---

## 2026-11-02: 121 thank-you and survey emails sent

Gmail and CRM data only; no app code or migration. Effort: high.

- **Audit before sending:** all 121 drafts had one unique recipient and one survey link, and every link matched its CRM invite. Live links loaded.
- **Sent:** one test send, sent copy checked, then the other 120 from maxperkins@ using Gmail's send-draft API, because the Gmail connector was no longer available. The 14 unrelated drafts stayed in Drafts.
- **Bounce:** Delina's `drosebart@comcast.net` was rejected, so that link stays unsent. The other 120 links are marked sent. Bounces were checked once, right after the send.
- **Test replies:** deleted the artist and attendee test replies. The test links remain and are blank.
- **Corrected:** the no-email Instagram DM list is 19 people, not 20, and 14 of them still need survey links.

---

## 2026-10-30: Thank-you drafts finalized and every recipient in the CRM

Gmail drafts and CRM data only; no app code or migration. Effort: medium.

- **Vol. 5 drafts:** the 11 artist and 15 attendee thank-yous now use the quick favor ending, with no bullets. Attendee drafts say "on October 23" instead of "on Friday", so they read correctly on any send date. Max chose this because many attendees are artists.
- **Contacts:** created 15 Vol. 5 attendees (Attendee tag, on the Vol. 5 event as confirmed) and Cullie Poseria (Event Host, linked to Bar Nun, on three Bar Nun events). Every survey link now has a contact.
- **Events:** added 48 existing people to the events they attended or hosted, so People lists match the survey records. Tagged Pat Hopkins as Event Host.
- **Tooling:** the claude.ai Gmail `update_draft` tool rewrites links into expiring redirects, so drafts with links must be rebuilt with the workspace draft tool.
- **Send plan:** Claude sends all 121 on Max's command, Monday 11/2 around 10am ET. One test send first, then paced batches, then mark links sent. Nothing has been sent.

---

## 2026-10-29: Host form requires only name, email, type of event, attendance

Merge `a968a8c` (branch `fewer-required`, `1b55e77`), pushed. No migration. Effort: low.

- Phone, event name, public/private, preferred date and start/end times are now optional (Max's call). A request with no event name gets "Event request: <org or person>" as its CRM name and id, and the alert email subject falls back the same way.
- Tested live on production with only the four fields (date, attendance and admission all "Don't know yet"): 200, pending event `evt_test_request_please_ignore` with no date, portal link loads, alert email sent to maxperkins@. Test event left for Max to delete in the app.

---

## 2026-10-29: "Ticketed or free?" on the host form; "Don't know yet" on attendance

Merge `1312375` (branch `admission`, `eb88a42`), pushed. No migration. Effort: low.

- New optional question **Ticketed or free?** (Ticketed / donation, Free, Don't know yet) beside Expected attendance on `/book` and the host portal; shown in the alert email and the CRM Host details tile. Kept separate from Type of event, and optional so existing portals don't gain a missing answer.
- **Expected attendance** gets the same "Don't know yet" checkbox as the date (stores `tbd`, shown as "Don't know yet").

---

## 2026-10-29: "Don't know yet" on the host form date; Andie Mechanic meeting

Merge `b951e8e` (branch `date-tbd`, `517ecd1`), pushed. No migration. Effort: low.

- `/book` and the host portal: a "Don't know yet" checkbox under Preferred date. It stores `tbd`, counts as answered, and never reaches the event record (only real dates do). The portal header reads "Date to be confirmed", the CRM shows "Don't know yet", and the alert email says "Date not set yet".
- Andie Mechanic: logged a meeting about Andie hosting a music/art showcase (hosting form to come, possible January show), with a follow-up due 11/12.

---

## 2026-10-28: Host survey about hosting in general; host drafts

Merge `7665c03`, pushed. No migration. Effort: low.

- Host survey drops the per-event attendance question and asks about "your events" in general (Max's call). Grant Metrics attendance still comes from sign-ins and typed numbers.
- Five host drafts in maxperkins@ ("Thank you for hosting at Sprout"): Jonathan (Queer Social), Cullie (Bar Nun, link now includes Sober October), Jess (Sing Easy), Rachel (Buzzkill, new link), and Pat (Max's draft with the host subject and link). Floorwork held for later.

---

## 2026-10-28: Open test survey, numbering fix

Merge `3102164`, pushed. No migration. Effort: low.

- **Open test survey ↗** on each Impact Survey tab opens a test link for that survey. Test replies show under Every reply marked Test and stay out of tallies, quotes and Grant Metrics.
- The form now numbers only questions it shows (a hidden attendance question made the host test skip 2).
- Max's earlier test links became test links, so they no longer need deleting.

---

## 2026-10-28: Personal attendee links, logo in form header, neighborhood question everywhere

Merges `aabdd04`, `0b8b584`, pushed. No migration. Effort: medium.

- **Personal attendee links:** each of the 86 attendee drafts now carries that person's own link, so the survey greets them by name and Replies shows who answered. The form no longer asks name or email. A shared link is now an attendee link with no email.
- **Logo:** the white Sprout Society logo sits in the shared form header (all surveys, /book, host portal, program form, /showcase).
- **"Where are you coming from?"** added as the first question on the artist and host surveys.

---

## 2026-10-28: Attendee survey asks where people come from; personal attendee drafts

Merge `322d404`, pushed. No migration. Effort: low.

- Attendee survey Q2: "Where are you coming from?" (one tap: Bushwick, Elsewhere in Brooklyn, Queens, Manhattan, Farther). Max kept the survey short: no loneliness, earnings or ZIP questions.
- The 7 BCC attendee drafts became 86 personal drafts greeting each person by first name (Max's edits kept). May drafts' subject now says Sprout N Tell.

---

## 2026-10-28: Attendee survey + attendee thank-you drafts

Merge `11794c4`, pushed. No migration. Effort: medium.

- **New Attendees survey** with one shared link per night, so it fits a BCC thank-you. Each submission is its own reply with its own private link (reopen to edit). Optional name and email. 60 replies per link per hour.
- Survey page opens on Showcase artists; Attendees > Send lists past nights with Create/Copy shared link.
- Shared links made for the 7 nights with sign-ins.
- **Drafts (maxperkins@, Max sends):** six BCC thank-yous by night (May Show n Tell, Game Night, Happy Hour, Vol. 2, Vol. 3, Vol. 4) and the survey paragraph added to the Vol. 5 attendee draft. Artists, staff and test sign-ins left out.

---

## 2026-10-28: Discord card off the survey thank-you screen

Merge `1c8f787`, pushed. Effort: low. Max's call: the Google review is the most important ask, so it is now the only one on the thank-you screen. Discord stays in the survey emails and the Copy email template.

---

## 2026-10-28: Google review steps shown before the tap

Merge `6b616c6`, pushed. No migration. Effort: low.

- Max missed the "Copied" note because Google opens in a new tab. The steps now sit above the button in a yellow box: we copy your answer; Google opens in a new tab; paste it, or write something else, and post.
- Button reads "Copy my answer and open Google" when Q5 has an answer.
- Google's review link has no way to prefill text, so copy-and-paste stays.

---

## 2026-10-28: Survey copy pass (intro, answer options, Discord, email template)

Merge `d226cfa`, pushed. No migration. Effort: low.

- **Intro** on both surveys: "Thank you for being a part of the Sprout Community, {name}! A few quick questions." with the first name filled in.
- **Artist answers.** Q1: A collaborator, A friend, New fans or followers, A gig lead, Something else, None yet. Q2: Sale/Tips, A booking, A collaboration, Something else, Nothing yet. "Something else" opens an optional text box; Replies show the words.
- **Discord card** on the survey thank-you screen, under the Google review card.
- **Copy email** uses Max's template with clickable "here" and "Discord" links (rich-text copy); hosts point to /book.
- **Gmail:** the 32 drafts rebuilt with links; Discord paragraph added to the 20 participant drafts without touching Max's personal edits.
- Test invite `sinv_test_max_review` created for Max to try the Google review live.

---

## 2026-10-28: Vol. 5 thank-yous + survey drafts, Google review button

Merge `e8f85ab` (commit `d258fd3`), pushed. No migration. Effort: medium.

- **32 Gmail drafts in maxperkins@ for Max to send:** 1 BCC thank-you to the 15 Vol. 5 door sign-ins (Discord, @sproutsocietyorg, /submit, /get-involved; "we'll share the next date"); 11 personal thank-yous to Vol. 5 artists with their own survey link; 20 personal survey asks to earlier artists (Vols. 1 to 4, Industry Day) naming their night. Max chose personal over one BCC (the link is per person).
- **Survey links:** 12 new artist links created, 19 reused from 10/8 (never sent); Sean Jeffers' link gained Vol. 5. All still unsent until Max sends.
- **Left out:** Journey C. + Christopher Brisita (dropped out), Rachel Long (co-host, personal note), Warren Carrington (unconfirmed he played). 20 past participants have no email and need an Instagram DM.
- **Google review button** on the survey thank-you screen: copies the person's Q5 testimonial and opens Sprout's Google review box (place ID `ChIJbV1ZHABfwokRXwYabmZeNyQ`, derived from the Maps listing). Shown to everyone, never only happy replies (Google's review-gating rule). Checked on a local production build; one test alert went to maxperkins@.

## 2026-10-28: Showcase past participants + artist survey list

Merge `0f90c01` (commits `eed080f`, `f4b19ec`), pushed. No migration. Effort: low/medium.

- **New Past participants tab on the Showcase page:** everyone tagged Showcase plus everyone who sent a program form for any event (Industry Day included), matched to their contact by Instagram or name, with the nights they played. Search, Music/Art/Other filter, Copy emails, Open contact. 58 people live.
- **The artist impact survey's Send list now comes from the same rule** (51 people with a past night), so the two pages agree. People without an email still get a link, shown with their @handle to send it as an Instagram DM. Each past participant shows a survey status chip that opens the survey's Send tab.
- **Data:** tagged 8 contacts Showcase who had played or sent a program form but weren't tagged (Beth Graybill, Franklin Speck, Greg Smith, Ian Lavely, Michael Ne Jame, Tim Smith, Pepper Auerbach, Mara Einson).
- No surveys have been sent yet; the 31 existing links are unsent.

## 2026-10-27: Get involved form + CRM page

Merge `933794c` (commit `d4ed76d`), pushed and live. Migration `sprout_interest` (applied). Effort: medium.

- **Public `/get-involved`** for people who aren't hosts: name, email, interest chips (Upcoming events, Showcasing, Hosting, Membership, Volunteering, Partnering, Just a question; no coworking, Max's call), message, Instagram, how they heard. The sent screen points to /book, /submit, the Discord, and @sproutsocietyorg.
- **New table `sprout_interest`** (authenticated-only RLS + explicit grants). Sends never write to contacts. Each send emails maxperkins@ with Reply-To the person; a repeat within an hour adds no second row; hourly cap 60.
- **🙋 Get Involved sidebar page:** New / Followed up tabs, interest filter, Add as contact (create-only; an email already in the CRM shows "In CRM" + Open), Copy email, Delete.
- Why: the Vol. 5 thank-you emails need a general "get involved" CTA. Next: draft those two emails in maxperkins@ Gmail for Max to send.

## 2026-10-24: Vol. 5 night stats, Emails collected on Outcomes

Merge `aaec755` (commit `543f6b1`), pushed and live. Effort: low.

- **New Outcomes field `emails_collected`** (JSONB-only, no migration): an "Emails collected" box on the event Outcomes tile, an "Emails collected" KPI on Grant Metrics, and a line in Copy numbers. Max: first-timers next to a ~50 headcount read as "35 came back", so emails get their own stat.
- **Vol. 5 outcomes filled:** headcount 50 (Max's estimate), emails collected 16 (17 door sign-ins, Kate J twice; 15 not yet in the CRM), first-timers cleared, artists 20 from the program (9 art, 4 music, 7 vendors).
- **QR scans 10/23 to 10/24:** door 28 (~23 after tests), program notes 9 (~4), Buzzkill Linktree 2. Call for submissions read 109, inflated by the self-pointing redirect loop; 2 real sign-ups on /submit.
- Door sign-ins sheet added to the Vol. 5 Links tile (`lnk_door_signins`).

## 2026-10-24: Kali Winkler's Instagram fixed to @kaliwink

Merge `54cc742` (commit `edfcfc0`), pushed and live. One `sprout_program_entries` write. Effort: low.

- Max confirmed @kaliwink is Kali's Instagram (they had typed it in the website box, and `kaliwink.art.nyc` in the Instagram box, which is not a live site). Fixed on the artists slide, the program's Instagram button, and their saved submission (website cleared).

## 2026-10-24: Four more Vol. 5 submissions on the TV deck and program

Merge `9d970e7` (commit `f0ef1f2`), pushed and live. Effort: low.

- **Kali Winkler** (art, @kaliwink.art.nyc) joins the third artists slide and the program's Artists section.
- **Girlypop(up)**, **Ali Joy Jewelry** and **The Bar Nun Life** sent "Something else", so they are vendors: a second vendors slide (`lineup-7-vendors.html`) and three more cards under Tonight's Vendors. Deck is now 12 slides; the program lists 20 acts.
- Kali typed `@kaliwink` as a website, so no Website pill; Venmo kept as Tip. Long vendor bios trimmed for the TV only; full bios are in the program.

## 2026-10-23 (night): "Leave your email" link in the program

Merge `026bdc8` (commit `97e7f15`), pushed and live. Effort: low.

- The call-for-submissions box at the bottom of the digital program is no longer one big link; "Leave your email" is now an underlined fuchsia hyperlink to `/submit`.

## 2026-10-23 (night): Buzzkill logo on /submit

Merge `4c63d43` (commit `989476a`), pushed and live. Effort: low.

- The call-for-submissions page header now reads Sprout Society × Buzzkill NYC. The Buzzkill wordmark (the cutout from TV slide 01) is now a file, `public/brand/buzzkill-logo.png`, shown on a small black tile because its mint color is hard to read on white. Checked at 390px and 1280px.

## 2026-10-23 (night): Buzzkill slide uses their program bio; Instagram list on the event

Merge `e960817` (commit `381120c`), pushed and live. One `sprout_events` notes write. Effort: low.

- The Buzzkill TV slide now shows the full bio Buzzkill sent through the program form; the logo shrinks to the height the bio leaves.
- Added an INSTAGRAMS block (artists, music, vendors, co-host; not Sprout Society) to the top of the Vol. 5 event's Notes; the existing notes are kept below it.

## 2026-10-23 (night): Two more Vol. 5 vendors

Merge `9a212b0` (commit `7a4ae04`), pushed and live. Effort: low.

- **Saint Vintage** (@k4ti333_, Depop) and **Modern Mystic Studios** (@modernmysticstudios) sent program info as "Something else", so both joined Tonight's Vendors in the program and on the vendors slide (now 3 vendors with Jillian Howery).
- `build_lineup.py`: transparent images are flattened onto white (Modern Mystic's dark logo vanished on black), and a `"contain"` position shows a logo whole instead of cropping it.

## 2026-10-23 (night): Buzzkill slide, QR tiles fill the space

Merge `2a43f15` (commit `b5b9eeb`), pushed and live. Effort: low.

- The photo column is now the logo's width, and the two QR tiles stretch to fill everything beside it, top to bottom, with bigger QRs and text. The logo sits at the top on near-square screens. Checked at 1920x1080 and 951x877 with no overflow.

## 2026-10-23 (evening): Gallery submission form in the CRM, auto-sent from /submit; Buzzkill slide redesign

Merges `dfe4feb` (commit `227f03f`) and `98bde26` (commit `45fe4d7`), pushed and live. Migration `sprout_gallery_form_tables` applied; two `qr_codes` writes. Effort: medium.

- **Native gallery form** replaces the Gallery Art Submission Google Form: `/gallery/<token>` (`components/GalleryForm.jsx`, `app/api/gallery/[token]`, `lib/galleryForm.js`, `lib/galleryDb.js`). Same questions as the Google Form, structured: name, email, Instagram, website, 1 to 4 pieces (title, width x height, medium, price, photo), hang-ready, would share more, statement, notes. Private edit key per artist, photos to `event-portal-files`, alert to maxperkins@ on each send/edit.
- **Two kinds of link:** one per event (new **Gallery** tile + popup on the event page, like Program) and one standing **open-call** link (`glf_open_call`). Max chose the open call because no upcoming Sprout N Tell exists yet.
- **`/submit` now emails the open-call link automatically** from hello@ (Reply-To Max), stamps `sent_form_at`, and shows an "Open the submission form" button on the thank-you screen. A repeat address is not emailed twice.
- **Showcase page > Gallery (open call) tab:** the open-call link, submissions waiting for a show (a dropdown puts each on an event's Gallery tile), and the `/submit` email list with who got the form.
- **Fixed the call-for-submissions QR:** its destination had been set to its own tracking URL (redirect loop); set back to `/submit`.
- **Buzzkill TV slide redesign (Max's asks):** full uncropped logo; right side = two compact QR cards at the bottom: "Learn more about Buzzkill" (new tracked code `new-sprout-sign-in-2026-buzzkill-linktree` -> linktr.ee/buzzkillnyc) above "Submit your work to showcase in future Buzzkill x Sprout Society shows."
- **Tested** on a local production build: bad link, missing fields, off-bucket photo dropped, edit-key checks, edit, and the auto-send (to maxperkins+test@). Test rows deleted. Form checked at 390px and 1280px; slide at 1920x1080 and 951x877.

## 2026-10-23 (later): Call-for-submissions list + Buzzkill co-host slide

Merge `dc6163f` (commit `42e317f`), pushed and live. Migration `sprout_submission_list` applied. One `qr_codes` row added. Effort: medium.

- **New public page `/submit`** (`app/submit/page.js`, `components/SubmitList.jsx`, `app/api/submit-list/route.js`): name, email, Music / Art / Something else, optional Instagram. Copy: leave your email and we'll send you the submission form.
- **Storage (Max's pick): a new `sprout_submission_list` table**, kept out of contacts like the coming-soon list. Columns: name, email, role, instagram, source, `sent_form_at` (to mark who got the form), created_at. Unique on lower(email), authenticated-only RLS, explicit grants. Each sign-up emails maxperkins@ (`notifySubmissionSignup`, Reply-To the person). Hourly cap 60; a repeat email answers "already on the list".
- **Buzzkill NYC has its own TV slide** (`buzzkill-call.html`, built by `build_call.py`): co-host card + a banana Call for Submissions panel with the tracked QR `new-sprout-sign-in-2026-call-for-submissions` -> `/submit`. It sits right after Welcome. Jillian Howery is alone on the vendors slide. Deck = 11 slides.
- **Program:** Buzzkill moved from Tonight's Vendors to a new "Co-hosted by" section, with a yellow call-for-submissions link to `/submit`.
- **Tested:** validation errors, a real insert, duplicate handling (test row deleted; one test alert went to maxperkins@); `/submit` and the program at 390px with no sideways scroll; the slide at 1920x1080 and 951x877 with no overflow; live QR 302s to `/submit`.

## 2026-10-23: Late Vol. 5 bios on the TV deck and program, plus a vendors section

Merge `7667aec` (commits `216460e`, `3818b98`), pushed and confirmed live. Built on a `vol5-new-bios` worktree, merged and removed. Effort: medium.

- **New program submissions added:** Emily De Lima and Max Sibner (art), Liara Neja (music).
- **"Something else" submissions = Tonight's Vendors (Max's rule):** Buzzkill NYC and Jillian Howery get their own section in the program and their own banana-accent slide. Jillian sent no photo, so she shows an initials tile.
- **TV deck now 10 slides:** welcome, artists x3, music x2 (Andie + Isabella, Sean + Liara), vendors, story, birthday, host. `build_lineup.py` gained the new slides, the banana accent and the no-photo fallback; `lineup-3-music.html` replaced by `lineup-4-music.html` + `lineup-5-music.html`.
- **Checked:** every new slide renders with no overflow at 1920x1080 and 951x877; program has 14 acts and no sideways scroll at 390px.

## 2026-10-22: Coming-soon page live at /coming-soon, with a launch-list sign-up

Merge `5acfc47` (commit `76479de`), pushed and live (200). Built on a `coming-soon` worktree, merged and removed. Migration `sprout_site_signups` applied. Effort: medium.

- **Public page `/coming-soon`** (`app/coming-soon/page.js`, `components/ComingSoon.jsx`): the Mission design Max signed off (Summary A, Middle layout): hero, "Get a note when it launches" sign-up, Russell's birthday fundraiser card (Donate), Discord + Host at Sprout cards, footer. Scoped `.cs-` styles, Lato. Checked at 390px and 1280px: no sideways scroll, no page errors.
- **Sign-ups land in a new `sprout_site_signups` table**, never in contacts (authenticated-only RLS, explicit grants, unique on email). `app/api/coming-soon/route.js` validates name + email, caps 60/hour, answers a repeat email as "already on the list", and emails maxperkins@ on each sign-up (`notifySiteSignup`, running total included). A failed alert never fails a sign-up.
- **Why a table, not contacts:** Max had not decided where sign-ups land; a separate list keeps junk out of the CRM and can be imported at launch.
- **Tested** on a local production build; one test alert went to maxperkins@ and the test row was deleted.
- **Next:** point sproutsociety.org at it, a tracked QR for the birthday slide, and the 11/1 Donate link swap.

## 2026-10-22: No fixed Sprout N Tell cadence; Buzzkill NYC logo on the TV title slide

Merge `96b69dc` (commits `8c238e0`, `4feec81`), pushed. Built on a `drop-fourth-friday` worktree, merged and removed. No migration. Effort: low.

- **"Fourth Friday of every month" removed** (Max: that cadence is over) from the TV welcome slide and the public `/showcase` form (intro + thank-you). Old wireframes, tutorials and the Comms work log keep it as history.
- **Buzzkill NYC wordmark on slide 01**, beside the Sprout logo with a "×". No original file exists in the repo, storage, hello@ Drive or Rachel's emails, so it was cut from a 374×213 screenshot Max supplied: tagline dropped, orange keyed to transparent, mint kept (~575px wide). Rendered at 1920×1080 and 951×877. Swap in an original file if Rachel sends one.
- Also fixed a pronoun in the entry below: Pepper Auerbach signs as they/them.
- **Birthday slide:** "Seed Fund: grants for the community builders and initiatives bringing people together" highlighted in banana (`8eb1266`, committed direct to main per Max).
- **Host QR codes → `/book`:** the three "Host Interest Form" codes in `qr_codes` (inside/outside/social) now redirect to the CRM's hosting form instead of the Google Form; verified on both tracker hosts. Test requests added 4 scans to the inside code (not removed).
- **Birthday QR deferred:** the coming-soon page is not live yet; building it is next.

## 2026-10-22: Vol. 5 x Buzzkill NYC show prep: program, TV deck, birthday slide

Merges `020b5dd`, `80d96bb`, `3258dc0` (pushed, confirmed live) + program entry data. No migration. Effort: medium.

### What changed
- **Program bios checked** against the "You're in" emails: 9 of 12 performers in (Sean Jeffers' Vol. 4 entry copied over). Missing: Emily De Lima, Warren Carrington, Liara Neja (reminder drafted in Gmail for Max). Journey C. and Christopher Brisita dropped out.
- **Program entries cleaned:** Pepper Auerbach's 7 submissions merged into one; their HEIC photo converted to JPG. Stephanie Wade's Instagram corrected to `@wadesinpaint`.
- **Digital program** (`public/sprout-sign-in.html?welcome`) rebuilt for "Sprout N Tell Vol. 5 x Buzzkill NYC" from the program entries.
- **TV deck** (`public/sprout-tv.html`) now 7 slides: Vol. 5 titles, three new lineup slides, and a new **Russell's 34th birthday fundraiser** slide (Seed Fund, $100,000 goal, opens Nov 1; no QR until the Givebutter page is published). New `tv-slides/build_lineup.py` rebuilds lineup slides from a list.
- Vol. 5 event got a **TV Slide Show** link.

### Why
The show is 10/23; the program page and TV still showed Vol. 4.

### Verified
Slides rendered at 1920×1080 and 951×877 with no overflow; program page at 390px with all photos loading and no sideways scroll; both URLs polled live after each push.

---

## 2026-10-22: Coming-soon page signed off on Mission; `/book` spam trap removed

App code (`fd657c4`, merge `c83e77b`) + wireframe. No migration. `npm run build` passes. Effort: low.

### What changed
- **Coming-soon landing page** (`docs/wireframes/2026-10-13_coming-soon-options.html`): Mission summary chosen; Name + Email capture; Russell's section moved under the sign-up and turned into the birthday fundraiser CTA (launching 11/1/2026, starts the Sprout Fund) with a Donate button; Funders card removed; "Join the Sprout Community" card links to the Discord invite; Host button goes to `/book`; Oxford commas.
- **`/book`**: removed the hidden "Company website" honeypot from the form, the route, and its CSS.

### Why
Max signed off on the page copy. The honeypot could be filled by Chrome autofill and silently reject real hosts, and the new page sends hosts straight to `/book`.

### Verified
Local production build: a request carrying the old honeypot field now gets the normal missing-fields reply; the field no longer renders on `/book`.

---

## 2026-10-08: Impact survey for hosts and showcase artists, editable in the CRM

App code (`af0e266`, merge `7f6903d`) + migration `sprout_impact_surveys` (applied) + org profile copy. `npm run build` passes. Effort: high (new tables, a public write path, Grant Metrics inputs). Ran on Opus 5.5.

### What changed
- **📝 Impact Survey page** (sidebar, after Grant Metrics), one survey each for Hosts and Showcase artists. **Edit questions** works like a Google Form: add, reorder, retype, options, rating rows, intro and thank-you text, live preview. Seven types: attendance per night, choose one, choose any, rating rows, 1 to 5, text, and testimonial (with "can we share this?" and "credit me as"). **Send** lists who should get a link (hosts on past Partner/Rental events; Showcase-tagged contacts on past events) with Copy email, Copy link, Mark sent and + Add someone. The CRM never emails anyone. **Replies** shows tallies, shareable quotes and every reply.
- **Public `/survey/<token>`**: one private link per person; reopening it edits their answers. Each reply stores the questions it answered, so editing the survey never rewrites old replies. Staff get an alert email per reply.
- **Grant Metrics**: a host's attendance answer fills a blank headcount (typed wins, then survey, then sign-in sheets), tagged "host survey"; shareable testimonials join "In their words".
- **Tables**: `sprout_surveys` (questions; a missing row means the built-in defaults) and `sprout_survey_invites` (one link + answers per person). Authenticated-only RLS, verified in `pg_policies`.
- **Org profile (Settings)**: mission, programs, population and main contact rewritten from the new website copy doc (social health, Bushwick HQ, the Directory, The Stoop, the Seed Fund). Contact = Danielle Efros Kastenbaum, Co-Founder & CEO.
- **Wireframe**: `docs/wireframes/2026-10-08_impact-survey-wireframe.html`.

### Why
Grant applications need proof the space does what it says: that people gather, connect and get support. Hosts and artists are the best witnesses, and the survey has to stay short and easy to iterate.

### Verified
18 logic checks on the answer rules and headcount precedence; 9 checks against a local production build (bad link 404, reply saved, unknown nights dropped, quote without share answer rejected, edit keeps the reply date, reopen shows answers, page renders); test rows deleted. Public page at 390px: no sideways scroll. CRM page not clicked through by Claude (login wall).

---

## 2026-10-06: Members page; Stripe membership invoices feed Grant Metrics

App code (`8f53bb0`, merge `5b0610d`) + data. No migration (JSONB-only fields). `npm run build` passes. Effort: medium, high for the contact writes.

### What changed
- **★ Members page** in the sidebar: every member (people and orgs) with plan, rate, billed through, last paid, next due (red when overdue) and status, plus a staff **+ Add member** form (person or org, plan, custom rate, Stripe / Givebutter / other, Stripe billing email). The form never creates or sends an invoice.
- **Stripe feeds dues like the sign-in sheets feed attendance.** `/api/members/stripe` reads invoices with a read-only restricted key and keeps only lines that say "membership" (the account also holds old gala and sponsor invoices). Invoices match a member by billing email and merge in memory on each load, so nothing from Stripe is copied into records or counted twice. Unmatched invoices are listed with an Add as member button.
- **Membership fields:** `rate`, `billing`, `billing_email`; payments gain `source` and `ref`. The contact and org Membership sections got the same fields.
- **Data:** backfilled Givebutter memberships for Queer Social (org, $55/mo), Pat Hopkins ($495/yr), Jess McAvoy (now billed in Stripe) and Brooke Feingold ($50/mo, cancelled 10/2, paid by Bryce Reynolds). Merged a duplicate Jess McAvoy record into `ind_jess_mcavoy` and repointed the Sing Easy 7/14 event.
- **Env:** fixed the misspelled `STRIPE_SECTRET_KEY` in `.env.local`; added `STRIPE_SECRET_KEY` to Vercel Production.

### Why
Sprout invoices members through Stripe from now on, and grant applications need membership proof that comes from payments rather than typing.

### Verified
12 logic checks against live Stripe and CRM data (all 3,852 contacts and 19 orgs still validate, old memberships still validate, case-insensitive matching, no double counting); the route returns 401 without a valid sign-in; writes dry-run first, then confirmed by query. Live Grant Metrics: 3 active members, $910 dues since May. UI not clicked through by Claude (login wall).

---

## 2026-10-06: Grant Metrics numbers typed in place; partner events by default; dark-mode input fix

App code (`e3172bd`, `eed7ea5`, `2a6f22d`, `dd6659d`, `25c77e4`; merges `52bfd40`, `5c1e0e4`, `b7c2244`, `2a962c0`). No migration (JSONB-only fields). `npm run build` passes. Effort: medium.

### What changed
- **Edit on the page.** Every event row in the By month dropdowns is editable: host (Sprout / Partner / Rental), attendance, first-timers, artists, members who came, dues collected, rental and rental fee. Each edit saves to that event's Outcomes, so the event page matches.
- **New outcome fields:** `artists` (typed wins over Program submissions), `members_attended`, `dues_collected` (adds to Dues). Typing a rental fee marks the event a Rental.
- **Partner-hosted events count by default.**
- **Dark-mode fix.** Typed numbers were invisible on a dark-mode Mac (white on white), and retyping saved Show n Tell first-timers as 181818. Inputs now set their own text color, the bad value was cleared, and first-timers or members can't exceed attendance.

### Why
Max wanted to enter numbers right where he reads them instead of opening each event.

### Verified
17 logic checks across the rounds against live data (schema round-trips, totals, fallbacks, rentals); all 19 live events still validate. UI not clicked through by Claude (login wall).

---

## 2026-10-06: Grant Metrics reads every sign-in sheet; per-event dropdowns by month

App code (`a1b9344`, merge `e8c1cdd`). No migration. `npm run build` passes. Effort: medium.

### What changed
- **Attendance reads the whole sign-in folder.** Every spreadsheet in the SPROUT N TELL Drive folder and its subfolders whose tab starts with a Timestamp column counts. RSVP, interest and master sheets are skipped. Each sheet's own time zone is converted to New York nights, and a person on two sheets the same night counts once. New sign-in sheets dropped in the folder count on their own.
- **By-month dropdowns.** Each month row opens to list its events with host, attendance (tagged sign-ins / typed / missing), first-timers, artists and rental fee.

### Why
Max suspected missing sign-ins. The MASTER CHECK INS sheet matched the kiosk nights exactly; the gap was the archived 5/19 check-in form, which the app did not read. Show n Tell now reads 18.

### Verified
9 logic checks against the live Drive folder and live events: per-sheet time zones, 6am night boundary, typed-vs-login email column, cross-sheet dedupe, skip rules, counts match the master (18 / 17 / 28 / 12). Attendance 57 → 78. UI not clicked through by Claude (login wall).

### Open
Max types real headcounts for Game Night (2) and Sprout Happy Hour (1) and the 6 events with no sign-ins.

---

## 2026-10-06: Grant Metrics reads door sign-ins; organizations can be members

App code (`15f71c6`, merge `cd04c00`). No migration (JSONB-only fields). `npm run build` passes. Effort: medium.

### What changed
- **Attendance from the front-door kiosk sheet.** A new staff-only route reads the Sign-ins sheet as hello@. GMT timestamps convert to New York time, sign-ins before 6am count toward the night before, and a person signing in twice counts once. A headcount typed in an event's Outcomes tile still wins; a blank one fills from that night's sign-ins when exactly one event falls on that date.
- **Organizations can be members.** Orgs get the same Membership section as contacts (plan, dates, payments), a ★ Member badge, and a ★ Members tab on the Orgs page. Grant Metrics counts member orgs in members and dues.

### Why
Max: the sign-ins on event nights are tracked in that sheet, so attendance should come from it instead of retyping. Member organizations need to count too.

### Verified
9 logic checks against live data (read-only): night rules, dedupe, typed-wins, two-events-one-night, org membership validation, member/dues totals. Live: Sprout n Tell 6/26 = 17, Vol. 3 = 28, Vol. 4 = 12; attendance 0 → 57. All 19 live orgs still validate. UI not clicked through by Claude (login wall).

### Open
Max enters headcounts by hand for the 9 events with no kiosk sign-ins.

---

## 2026-10-06: Grant Metrics: event outcomes, membership tracking, proof-of-concept page

App code (`ebfb437`, merge `181d8d3`). No migration (JSONB-only fields). `npm run build` passes. Effort: medium.

### What changed
- **Outcomes tile on every event:** hosted by (Sprout / Partner / Rental), headcount, first-timers, where the count came from, rental fee and paid date (rentals only), and a quote from the night. Artists featured and people linked fill in on their own. Past events with no headcount show a prompt.
- **Membership section on every contact:** plan (day $17 / monthly $55 / annual $495), start, status (active / lapsed / cancelled), end date, how they usually pay, and a payments log. An active monthly or annual plan turns on ★ Member; a day pass does not.
- **Grant Metrics page** (📈 in the sidebar): events held, total attendance, unique people, repeat rate, first-timers, artists featured, showcase applications, active members and dues, rentals and fees, a table by month, quotes, and how people heard. Range chips (all time / this year / last 3 months / custom), a switch for partner-hosted events (off by default), a list of events missing a headcount, and "Copy numbers for an application".
- **Supabase auth:** removed a stray grant-tool URL from the CRM's redirect list. Confirmed Danielle's invite went out today against the live Vercel URL.

### Why
Danielle is applying for grants that want proof of concept (people come, come back, and help make the programming) more than revenue. Bar sales are negligible and untracked, so they are left out. Membership and rental fees start as manual entry.

### Verified
18 logic checks pass, run against live data read-only: schema coercion, legacy records, membership dating, partner toggle, and every live event and contact still validates. Live today (May 1 to Oct 6): 12 Sprout events, 74 unique people, 14% came back, 15 artists, 4 showcase applications. All 12 events lack a headcount, so attendance reads 0 until backfilled. UI not clicked through by Claude (login wall).

### Open
Backfill headcounts for the 12 past events; mark partner events (Bar Nun, Queer Social) and rentals; enter current members.

---

## 2026-10-02: Queer Social series become single recurring events

App code (`12b9e0c`, merge `29e00c7`) + data. No migration. `npm run build` passes. Effort: medium.

### What changed
- **New repeat option "On specific dates"** (`recurrence.frequency: "dates"` with a `dates` list). Repeats → On specific dates shows date chips to add or remove; the event date follows the earliest one, so the calendar, Upcoming list and auto-complete all work.
- **Queer Social - Sober Hangout** is one event with 7 dates (8/21 to 12/15) and keeps its portal, links, flyer and comms. **Queer Social Body Wellness Class** is one event with 3 dates (8/13, 9/15, 10/20). The two empty August records were folded in and deleted.

### Why
Max wants one page per series so links, media and one portal link hold for every date. The dates follow no weekly or monthly pattern, so the existing repeat rules could not express them.

### Verified
The schema accepts the new shape and existing weekly series still validate. The deploy went live before the data write (the old schema would have dropped the events on save). Max confirmed the Events list shows both series with their next date.

### Open
11/3 and 12/15 are Tuesdays labelled Sober Hang on the calendar; Max to confirm. Body Wellness needs a portal.

---

## 2026-10-01: Event media downloads keep their extension, and Download all

App code (`b85187d`, `e4825b6`, merge `0b354ed`) + new dependency `fflate`. No migration, no data change. `npm run build` passes. Effort: medium.

### What changed
- **Downloads open now.** The Download button saved each file under its label, and 62 of 68 uploads have plain-title labels with no extension ("Thompson Ukpebor · Photo 1 · 12x12″"), so Windows could not open them. `mediaDownloadName()` puts the stored object's extension back and removes the ″ inch mark and characters Windows rejects.
- **⬇ Download all (N)** in the Media popup saves the uploads on screen as one zip: the open folder, Unfiled, or All with each folder as a subfolder. Links are left out. Built in the browser with `fflate`, stored uncompressed, named after the event and folder.

### Why
Max needs the media back out of the CRM, and the Vol. 5 gallery holds 58 artworks across 17 artist folders, too many to download one at a time.

### Verified
All 68 live files get a filename with an extension, and Supabase answers `?download=` with an attachment header. The zip helper ran against the live Vol. 5 event: 62 files, 17 subfolders, 29.5 MB, none failed. The `event-media` bucket sends `Access-Control-Allow-Origin: *`, which the browser zip needs.

### Same session
Composer's Compass got per-file Download, Download all, and Sprout's media folders on its concert page (its App Session 134).

---

## 2026-09-29: Instagram outreach campaign, part 1 (the scrape)

Data + docs only. No app code, no CRM writes. Effort: medium.

### What changed
- **Scraped @sproutsocietyorg's follow list through Claude in Chrome.** All 1,026 follows came back newest first from the Following popup's own endpoint with `order=date_followed_latest`. The default order is a ranking, not follow date.
- **Set a ~3-month cutoff (top 170)** from accounts with known dates, since Instagram shows no follow dates.
- **Deduped against the CRM** by handle and by display name: about 38 already on file.
- **Triage sheet for Max:** 131 new accounts in hello@'s Drive ("IG Outreach Triage — Follow-backs Jul–Sep 2026", `1smxB08OiOqqqr_sDAlZY7tt6wCKKxcbf11SvHFigeKY`) with a Keep column, best-guess type and profile links.
- **Open-web research** on the first 7 new accounts.
- **New guide `docs/guides/instagram-browser-scrape.md`** and a matching CLAUDE.md section + memory playbook, because Claude kept telling Max this couldn't be done. Covers how to connect (`/chrome` → Reconnect, then `@browser`), the endpoint that works, what triggers a 429 (`web_profile_info`), and the cutoff and dedupe method.

### Why
Max wants a big outreach campaign to the recent wave of follow-backs, and the browser route kept getting refused or fumbled.

### Open
- Max marks keepers; then profile visits, research and CRM creates.
- Confirm Robbie/robstanleytunes, Sim/Beth Graybill; add Rachel Emma Ray?

---

## 2026-09-27 to 09-29: Gallery hang plan, artists into the CRM, media folders

App code (`42c3a16`) + data. No migration (JSONB-only fields). `npm run build` passes. Effort: medium.

### What changed
- **Gallery hang plan.** Read the Gallery Art Submission Form responses (Max linked a responses sheet, `1WLFHYF_…McI0`; there was none before). 17 real artists + Rachel's "Test" row. Packed every piece onto Max's walls (A 70.5×40, B 101×32, C 103×32, D 44×40, E 196×62, optional F 240×40, all W×H) with 3″ inside an artist's group and 6″ between artists. **50 of 57 pieces fit without F, 54 with it; all 16 hanging artists get at least one piece either way.** Dossa boy's zines go on a table. Orientation came from the uploaded photos (Tristan's two "10x30" hang 30 wide; Samuel, Liv's Hesitation, Glenn's The Interview, one Journey canvas are landscape). Published as a private artifact with each wall to scale, real thumbnails, artist-group outlines with names, and per-wall install measurements: https://claude.ai/artifact/TNShLNgmHrXkb4gwBSm9Za
- **Artists into the CRM.** 16 new contacts (Art + Showcase, warm, sizes/medium/readiness/short bio in notes, dated touchpoint). Pepper Auerbach already existed (`ind_pepper_auerbach`), so it got a touchpoint instead of a duplicate. All 17 added to Vol. 5 (`evt_sprout_n_tell_sprout_society_x_buzzkill_`) People (4 → 21).
- **Event media folders (`42c3a16`).** The Media popup was one flat pile. Now: a `media_folders` list on the event (so empty folders can exist) and an optional `folder` id on each media item. Folder chips (All / Unfiled / each folder) filter the grid and set where uploads and links land; + New folder, Rename, Delete folder (files move to Unfiled, never deleted); a Move-to menu on each card. Pushed right away because the live app's old schema would have stripped `folder`/`media_folders` on the next save of the Vol. 5 event.
- **Vol. 5 media loaded.** 18 folders: "Hang plan" (layout link + the original Drive uploads folder) and one per artist, holding 58 artwork images resized to 1600px + the 4 zine PDFs, uploaded to the `event-media` bucket under `<event>/gallery/`. Links gained the responses sheet and the form's edit link. Verified the stored event against `validateEvent`: all 64 items, 18 folders and every folder assignment survive.

### Open
- Rachel's "Test" row: is she showing (three 10×12)? They would fit.
- Names to confirm: Thompson (form says Heisenberg, upload account Ukpebor), Portraits of Hue ("superdaimos guevarra"), Dossa boy ("warren job").
- Thompson and Ari sizes are guesses; unnamed pieces (Rebecca, Kendrie, Christopher) are matched to thumbnails by upload order.

---

## 2026-09-23: Every public form now emails Max

App code + one column migration (`sprout_event_portals_alerted_at`, applied). `npm run build` passes. Effort: medium.

### What changed
- **`/program/<token>` alerts (`1c260db`).** An act sending their bio, photo and links used to tell nobody; it sat on the event's Program tile until someone went looking, usually the night the program gets built. Now staff get an email on a new submission **and** on an edit, subject-lined "Program info" or "Program update", carrying the name, role, bio, the photo inline at 120px, their links as chips, and a button to the event.
- **`/portal/<token>` alerts (`a411108`).** The host portal was the last silent form. It **autosaves as the host types**, so an alert per save would flood the inbox. Two triggers instead: pressing **"everything I have is in" always emails**, and **edits email at most once per portal per 12 hours**, throttled by a new `alerted_at` column. Worst case is two emails a day per portal however much they edit. The email shows the progress bar, how many required answers are in, exactly which ones are missing, and says so in green when none are.
- Both follow the established pattern: sent as hello@ through the existing `GMAIL_*` credentials to `BOOKING_NOTIFY_TO` (unset everywhere, so maxperkins@), awaited but caught, so a failed alert can never fail someone's submission.
- **Follow-ups on the four showcase applicants**, due 2026-09-30, written through the MCP so the flat field and the `next_actions[]` entry stay in sync.

### Verified
`npm run build` passes. Program link resolution checked against the real module (handles to URLs, custom other-label kept). Portal throttle math checked at never / 1h / 11.9h / 13h, and progress read from the real Vol. 5 portal (12 of 15 answers, 10 of 10 required). One real test email delivered for each. The portal test touched no data, since the throttle stamp is only written inside the route. The only public form left silent is the door kiosk, which writes to its Google Sheet by design.

### Two lessons saved to memory
- **`workspace-mcp-oauth-state`**: "Invalid or expired OAuth state parameter" means two `workspace-mcp` instances are fighting over the callback, not a broken account. Nothing listening on 8000-8010 is the tell. Kill them all, reload, and the cached token refreshes with no sign-in. Both Google accounts have valid tokens and maxperkins@ can send, draft and read mail.
- **`no-inferred-pronouns-in-records`**: default to they/them in touchpoints, notes and next actions. I wrote "her" from names alone twice in one session and had to repair both with `jsonb_set`.

---

## 2026-09-23: First outreach off the showcase form

Email + data only. No app code, schema or migration change. Effort: low.

### What changed
- **Four Gmail drafts from maxperkins@** to the showcase applicants who signed up **after Vol. 4**: Isabella Paris (9/14), Liara Neja (9/15), Je'Jae Cleo Mizrahi (9/15), Andie Mechanic (9/19). Max reviewed and sent them himself.
- **The message is Max's own copy, identical for all four**, only the first name differs. Subject "Performing at Sprout N Tell", plain text, the /showcase link on its own line, next date 10/23 with November and December offered as alternatives. He rejected a first draft that personalized each email from the applicant's own form answer: one simple message is what he wants.
- **Four touchpoints dated 2026-09-23**, written through the MCP `add_touchpoint` tool so the merge rules and validation hold. Each contact now carries two: their application and this email.

### Who was deliberately excluded
Attendees, always. Also Tim Falvey and Brandon Wisecarver, who applied before Vol. 4 and played it, and Nic Black, who is a hosting lead rather than a showcase one. 23 contacts have been created since Sept 1, so "the new Sprout N Tell contacts" needs narrowing every time it comes up.

### Corrected before it stuck
The first three touchpoints said "her", inferred from names alone. Pronouns are not a field in this CRM and nobody stated them. Rewrote all three to they/them with a targeted `jsonb_set` on the last touchpoint's summary.

### The Google auth lesson
A cached token refused to refresh, the sign-in tab that opened failed with "Invalid or expired OAuth state parameter", and the cause was **two `workspace-mcp` instances**: one minted the OAuth state, another handled the callback. Nothing was listening on ports 8000-8010, which is the tell. Killing every instance and reloading the window left exactly one, and the cached token then refreshed with **no sign-in at all**. Both hello@ and maxperkins@ tokens are valid, and maxperkins@ carries send, compose and modify scope. The older note that maxperkins@ has no cached token and a broken re-auth is obsolete; it was never the account, it was the collision.

---

## 2026-09-22: Showcase form replaces the Sprout N Tell Google Form

App code + one applied migration. `npm run build` passes. Committed + pushed (`9fdec49`) and confirmed live. Effort: medium.

### What changed
- **Wireframed first** (`docs/wireframes/2026-09-22_showcase-form-wireframe.html`, published as an artifact). Max's calls: showcase applications only (attendee RSVPs stay on the Google Form for now); one standing link rather than a per-event token; a review queue rather than auto-created contacts; links matter more than uploads because most people send a streaming URL; no "which night" question, since the form says we usually host the fourth Friday and we reply with date options.
- **`/showcase` (new):** the public application. Role chips (Music / Art / Something else), what you would showcase, repeatable link rows, optional audio or image uploads (3 files, 25MB each), name, email, phone, Instagram, and anything we should know. No sign-in, no Google account. Required: role, pitch, name, email.
- **`app/api/showcase` (new):** the only public write path in the CRM not scoped by a secret token. Writes with the service-role key into its own table, caps submissions per hour, swallows a repeat send from the same address, and accepts file URLs only from our own public bucket. No honeypot field, deliberately: Chrome autofill filled the program form's hidden trap and blocked a real person.
- **`lib/showcaseForm.js` (new):** one shape shared by the form, the route and the CRM (limits, sanitizing, required-field checks, link labelling, plain-text dump).
- **`lib/showcaseDb.js` (new)** + **migration `sprout_showcase_applications` (applied):** `id/status/name/email/role/data/contact_id/event_id`, authenticated-only RLS, matching every other `sprout_*` table.
- **`components/ShowcaseApplications.jsx` (new):** a Showcase sidebar item with New / Accepted / Passed. Each card plays submitted audio inline, shows image thumbnails, and renders pasted URLs as labelled pills (Spotify, SoundCloud, Bandcamp, YouTube...). Accept opens a modal to pick the night; Pass and Delete keep junk out of the CRM entirely.
- **Accept is the only path that writes to contacts.** A new person becomes a contact tagged Showcase (plus Music or Art), Community bucket, warm, `how_heard` filled, pitch and links in notes, a dated touchpoint, and is added to the chosen event's people. An email that already belongs to a contact **merges** into that record (fills blanks, unions types, appends a touchpoint) instead of creating a second one, and a different address is kept in `alt_emails`.
- **`lib/notify.js`:** a staff alert email per application carrying the pitch and the links, so most can be judged without opening the CRM.
- **`CRMManager.jsx`:** Showcase nav item and view, single-row `createOneContact` / `saveOneEvent` (the bulk saves re-upsert all ~3,800 rows), and a `/?view=showcase` deep link for the alert email's button.

### The bug found on the way
`alt_emails` was missing from `ContactSchema`. Zod strips unknown keys, so **every save through the app silently dropped it** — any contact with a second email (Janaye, Camilla, Remy, Kingsley, Mac, Nina, Syd) would have lost it the next time their record was saved. Added as a JSONB-only field with an array default. No migration; existing records without the key still validate.

### Why
Max asked to abandon the Google Form so applicants can send audio, images or links to their work along with their contact details, in the same spirit as the program link.

### Verified
- `npm run build` passes; `/showcase` and `/api/showcase` both registered.
- Migration applied; `pg_policies` confirms `authenticated_all` only.
- Five validation rejections return plain-language errors, including a forged role value.
- A real submission round-tripped through the live route: duplicate and blank links dropped, a file URL pointing at an outside host stripped while the legitimate one was kept, a double-send swallowed as a duplicate. Test row deleted (table back to 0).
- 15 logic checks against the real modules, including the Accept records through the real `validateContact`: new and merged contacts validate, `alt_emails` survive Zod, existing relationship types are kept.
- Rendered in real Chrome at 390px and 1280px: no horizontal scroll, no page errors.
- Deployed and confirmed in production: the page serves and the API validates on the live host. The CRM queue was not clicked through by Claude (login wall).

---

## 2026-09-15: Day Board replaces the CRM dashboard

App code + one applied migration. `npm run build` passes. Effort: high (new table + RLS, CRM next-action writes, scheduled email). Ran on Opus 5.

### What changed
- **Designed it first.** Clickable wireframe `docs/wireframes/2026-09-15_day-board-wireframe.html` (published as an artifact, 6 versions). Max's calls: Dasha-Board structure (a checklist, not a timed calendar); a weekly bank of tasks to place on days; Trello, Givebutter and the QR tracker stay off; Sprout calendar hours are their own total; no targets; a completed task STAYS on the list struck through with Undo; push notes optional; anything not done moves forward at midnight (replaces Dasha's "review unlogged days"); day cycling; emails on New York time.
- **`components/DayBoard.jsx`** (new): the sidebar's Dashboard is now "Day Board". Day view (calendar items, then tasks with Complete / Push / Follow up and a ⋯ menu for hours, category, move to another day, back to the bank, open in the CRM, delete) and Week view (weekly bank with priority order + a 7-day grid). Meters show done out of what the week asks for, by category (Google Calendar colors: Flamingo, Peacock, Graphite, Banana, Sage).
- **`lib/dayBoard.js`** (new): the shared rules (New York dates, push, CRM follow-up mirroring, CRM record transforms, totals), used by the board and the emails.
- **`lib/googleCalendar.js`** (new) + **`app/api/day-board/calendar`**: reads `maxperkins@sproutsociety.org` and the Sprout HQ Program Calendar with hello@'s existing server token (no new sign-in). Signed-in staff only. Skips declined invites.
- **`lib/dayBoardSummary.js`** + **`app/api/cron/summaries`** (new): daily recap (9pm ET, or 30 min after the last calendar item) and weekly summary (Sunday 6pm ET) to maxperkins@, sent once via a claim table, with stale-claim takeover.
- **Migration `sprout_day_board` (applied):** `sprout_tasks` (authenticated RLS), `sprout_summary_sends` + `sprout_cron_keys` (service role only), `sprout_tasks_roll_forward()`, pg_cron + pg_net, a Vault secret generated in the database (the route checks its sha256), jobs `sprout-tasks-roll-forward` (hourly) and `sprout-day-board-summaries` (every 15 min).
- **`lib/services.js`:** task CRUD, roll-forward RPC, fresh CRM record reads, calendar fetch. **`CRMManager.jsx`:** `saveOneContact` / `saveOneOrg`, render DayBoard. **`lib/notify.js`:** exports `accessToken`.

### Verified
- `/code-review high` found 5 issues, all fixed: Undo could erase an org's newer follow-up; rescheduling a single-action record closed its task and duplicated it; a stale page could close open tasks (now re-reads records before syncing and before every CRM write); a killed send blocked that email forever; declined invites counted as hours.
- 21 logic checks against the real modules; real CRM → 19 follow-ups land in this week's bank; both calendars read live; both emails rendered.
- Not clicked through by Claude (login wall). Max previewed on localhost:3000: "beautiful."

---

## 2026-09-15: Intake sweep (17 new contacts) + Vol. 4 thank-you list

Data-only: 17 creates via the `sprout-crm` MCP, one `alt_emails` update and one event roster update via `execute_sql`, plus two Google Sheet edits. No app code or schema change. Effort: medium.

### What changed
- **Swept all 4 canonical intake sheets** (every row read, one SQL email match incl. `alt_emails`, then a name check). 19 unmatched emails became **17 new contacts** (1 junk, 2 were the same person).
  - **12 Vol. 4 kiosk sign-ins (9/11):** Gabby Morales, Ryan Bouimad, Alice Kutuzoff, Robbie Donaldson, Nikita Boyce, Jeanne Yvonne, Arshnoor Kaur, Donovan Tula, Robert Fernandez, Srushti Hebbar, Miloni, Jay. All `attendee`, warm, Community, with a dated touchpoint.
  - **3 Interest Form RSVPs:** Saihaj Gulati, Nasir, Janaye Betts (second RSVP email `danicameron536@` stored in `alt_emails`).
  - **1 showcase applicant:** Isabella Paris (`music`, applied 9/14). Max confirmed she is new, not the older "Isabella" (`ind_mosrukqkxzbf`).
  - **1 hosting lead:** Nic Black (`event_host`, cool, @queerbk; no reply to the 7/27 follow-up).
- **MASTER Master List:** appended all 17 (rows 95–111) with the source sheet for each.
- **New tab "Campaign Monitor Import (Vol. 4)"** in MASTER: 23 people for the Vol. 4 thank-you note (12 sign-ins, 8 performers, 3 RSVPs). mPATH resolved to Pat Hopkins from his program submission (Venmo + Proactive Panic Linktree). Greg Smith included per Max despite an old column F "don't include".
- **Vol. 4 event (`evt_mrkzhez3qdj3`):** added the 12 sign-ins + 3 RSVPs to `contact_ids` (13 → 28); the 12 sign-ins also to `confirmed_ids` (8 → 20).

### Why
Max asked to enter the new people from the sheets and to build a Campaign Monitor list for a Vol. 4 thank-you note. Nothing was sent; Max sends it himself.

### Skipped
`jshgdgsh@` ("Jason X" junk) and Max's own test row on the Host form.

---

## 2026-09-14: Eventbrite links on the September Queer Social events

Data-only (two link appends on `sprout_events` via `execute_sql`). No app code or schema change. Effort: medium.

### What changed
- **Queer Social Body Wellness Class, 9/15** (`evt_qs_body_wellness_20260915`): added the direct Eventbrite ticket page.
- **Queer Social Sober Hangout, 9/25** (`evt_qs_sober_hang_20260925`): added the direct Eventbrite ticket page.

### Why
Max asked to add the media and links from his maxperkins@ Gmail. Both flyers and the `bit.ly/safespacetickets` link were already attached on 9/10, and Gmail held nothing newer. The bit.ly link on the flyers only reaches Queer Social's Eventbrite organizer page, so each event now also links to its own ticket page. I verified each page's date and address (26 Scott Ave, 7pm) before writing. The existing links stay.

### Found, not acted on
- Queer Social's 10/30 Halloween Rec Center Realness is on Eventbrite but has no CRM event.
- The 8/13 Body Wellness event is empty; its link and flyers are in the July and August emails.
- The claude.ai Gmail connector's attachment IDs return 403 in the `google-workspace` MCP, and no maxperkins@ workspace token is cached.

---

## 2026-09-12: Sprout CRM demo carousel for the AI portfolio

Portfolio deliverable, built in the AI Tool Portfolio repo (`demo/sprout-crm-demo.html`, commit `6c226cc`). No Sprout app code, schema, or data change. Effort: low/medium.

### What it is
A standalone HTML slideshow that will replace the Sprout CRM Loom video on the portfolio, in the same style as the Composer Hub carousels: a clickable nav strip, a large title and state line per slide, side arrows. Every screen is rebuilt as live HTML from the real CRM styles, filled with placeholder people and emails. Sprout N Tell Vol. 4 is the only real name.

### The five slides
Dashboard, Contacts, Events Portal (marked NEW), Newsletter, Outreach/Claude MCP. The Events Portal slide mirrors the real Vol. 4 event page: host details, program submissions, checklist, people, links, and media. The Outreach slide adds a short text box on how Claude finds people to reach out to under an editable outreach protocol.

### Numbered notes
Each slide except Outreach carries short numbered notes with matching pins on the screen, in the Dasha-Board demo's style. The notes stay pinned to the top while a slide scrolls (the stage clips with `overflow: clip`, since `overflow: hidden` disables sticky).

### Iteration
Started at 11 slides and cut to 5 on Max's feedback: the booking request, host portal, program form, events calendar, Claude Code transcript, and JSON import slides were removed. Verified headless at 1280, 960, and 420px wide: no script errors, no em dashes, no horizontal overflow, every nav tab lands correctly. Not yet transplanted into the portfolio's `index.html`.

---

## 2026-09-11 (second session): TV slideshow ready for Sprout N Tell Vol. 4

Design deliverable + hosted deck only (`public/sprout-tv.html`, `virtual-agency/employees/Design/deliverables/tv-slides/`). Commits `7e969e8`, `5373362`, `dbc0818`, `968c26d`, `40fa058`, `7bc15eb`, each confirmed live on Vercel. No app code, schema, or data change. Effort: medium.

### Audit
The live deck loaded, looped, and wrapped cleanly in real Chrome. Every slide QR decoded and redirected correctly. All TV QRs still encode the old Cloudflare worker host (`qr-tracker.maxwellhperkins.workers.dev`); it still works and its targets match `qr_codes.dest`, so it was left alone for tonight and flagged for later.

### Trims (`7e969e8`, `5373362`)
Removed the Sprout By Day slide. Raised the slide time from 12s to 17s. Slide 1's QR caption now reads "Scan for Tonight's Program", and its lead line notes Vol. 4 was postponed from 8/28.

### Lineup slides (`dbc0818`, `968c26d`, `40fa058`)
Three event-specific slides after Welcome, built from the program form submissions: Tonight's Artists (Shradha Sardana, Brandon Wisecarver, Maggie V. Miles), Tonight's Music (Tim Falvey of Big Iron Echoes, This Here Giraffe, Sean Jeffers), Tonight's Music (mPATH, Greg Smith). Photos are resized and embedded so the deck stays self-contained. Went through three layouts on Max's feedback: three columns were too small, stacked rows were still too small, and the final version gives each act a third of the screen height on any screen shape, with the photo and name/handle on the left and the bio on the right. Bio text auto-sizes to the largest size that fits (about 39-58px on 1080p). Long bios are cut to their first sentence; full bios stay in the program.

### Program callout (`7bc15eb`)
"Full bios, links, and tips are in tonight's program." is now large and white on all three lineup slides, with a small QR beside it. It is the same tracked program code as slide 1 and skips sign-in.

---

## 2026-09-11: Vol. 4 program notes, QR dashboard all-time view, People tile add button

App code in two repos. CRM commits `351a41f`, `4921aec`, `9f7c75e`; qr-tracker commits `46dedbf`, `86a9385`, `7d4c259`. `npm run build` passes. Effort: low for the program; diagnose medium / fix low for the QR dashboard.

### Sprout N Tell Vol. 4 program (`351a41f`, `4921aec`)
Built tonight's program on the sign-in page Welcome panel from the 7 program form submissions (Art: Shradha Sardana, Brandon Wisecarver; Music: Tim Falvey of Big Iron Echoes, This Here Giraffe, Sean Jeffers, mPATH, Greg Smith). Each act now has a photo, a collapsible About bio (verbatim), and every submitted link as a pill (Tip, Instagram, Website, Links, YouTube, TikTok, Spotify). mPATH typed a Spotify URL into the link-label field, so it became a Spotify button. Maggie Miles still to add. The taller page exposed a layout bug: `body` used `align-items:center`, which pushed content taller than the screen above the viewport where it could not be scrolled to. Fixed with `margin:auto` on the card. The inside "program notes" QR already skips sign-in via `sprout-sign-in.html?welcome`.

### QR tracker "0 scans" (qr-tracker `46dedbf`, `86a9385`, `7d4c259`)
No data was lost: all 20 codes kept their counts in `qr_daily_scans`. The dashboard only offered 30/60/90-day ranges, opened on 30d, and the last scans before tonight were 8/5, so every view read 0. Added `days=all` to `/api/stats` (reaches back to each code's first scan), an All button that is now the default, all-time totals on every QR tile, and a total label that names the selected range. Max was also viewing a stale local `QR Dashboard.html` that still called the retired Cloudflare Worker (which errors on the all-time request); that file is now a shortcut to `qr-tracker-gold.vercel.app`. The old worker still writes to the same Supabase table, so scans through either URL count.

### People tile add button (`9f7c75e`)
The event dashboard redesign left no quick way to attach people. The People tile and its popup now have "+ Add person": search contacts by name, email or @handle, click (or Enter) to attach. Not clicked through by me (login wall).

---

## 2026-09-10 (third session): Participant program form, sign-in sheet, QR tracker findings

App code + two new Supabase tables. Commits `2e08e55` (form + tile), `58a7e87` (slide), `9f80af2` (autofill fix); `npm run build` passes. Effort: medium; diagnose medium / fix low for the autofill bug.

### Brainstorm: QR sign-ins, program, and TV in one place
The QR tracker is no longer a Cloudflare app. It runs on Vercel (`qr-tracker-gold.vercel.app`) with its data in the CRM's own Supabase project (`qr_events`, `qr_codes`, `qr_daily_scans`), so the CRM can read scan counts directly and the printed QRs keep working as long as that host stays up. Found, not fixed: the tracker's destination endpoints have no auth and the `qr_*` tables allow public writes, so anyone could repoint a printed QR. Max settled on two QRs (door sign-in, inside program), sign-ins staying in the kiosk sheet, and CRM adds only on request. Nothing built toward the combined "Event Night" tile yet.

### Sign-in sheet is a live intake source again
The sign-in page still writes to `Sprout Society — Sign-Ins`. Max moved it out of Archive into `03 Surveys & Forms/SPROUT N TELL`; the sweep list in CLAUDE.md and the READ ME FIRST doc in the CRM INTAKE folder now list it as live source #4.

### Participant program form (`2e08e55`)
One public link per event (`/program/<token>`) for artists and musicians to send a name, role, bio, photo, and links (Instagram, Venmo, website, Linktree, one other), plus an email that is not printed. Nothing is required. Each send gets a private edit key stored in the browser so the sender can fix it later. New tables `sprout_program_forms` and `sprout_program_entries` (authenticated-only RLS, public access through the service-role route); submissions sit apart from the event record so an event save cannot wipe them. Photos must come from the `event-portal-files` bucket; 60 sends per hour per event. The event dashboard gets a Program tile and a popup with every submission, link buttons, photo download, delete, rotate link, and copy-all-as-text. 15 API checks passed against the built app; test data deleted.

### Autofill blocked a real send (`9f80af2`)
Max's first send failed with "Something went wrong." A clean send to production saved, and the message matched the honeypot: Chrome autofilled the hidden spam-trap field beside the email box. The honeypot is removed from the program form. The `/book` form has the same honeypot and the same risk; not changed yet.

### Email field removed from the program form (`0c5d26b`)
Participants filling out the program form are already known contacts, so the form no longer asks for an email. Removed from the form, the saved fields, the CRM popup, and the copy-all text. The `/book` booking form still asks for email.

### Correction
Vol. 5's event id is `evt_sprout_n_tell_sprout_society_x_buzzkill_`, not the id in the earlier notes.

## 2026-09-10 (later): Events portal fixes, prefill, logos, and booking alerts

App code + one Vercel env change. Commits `fb1a5c4`, `cdf5ee2`, `cdf8d8c`, `426c0ff`, `c5a22a1`, `3942425`, all pushed; `npm run build` passes. Effort: diagnose medium / fix low for the broken link, medium for the rest.

### "This link did not work" on a valid portal link (`fb1a5c4`)
Max created a portal link from the Queer Social - Sober Hangout event and it opened to "This link did not work." The portal row and its 22-char token were correct, and the local service key found it instantly; production 404'd. Root cause: the production `SUPABASE_SERVICE_ROLE_KEY` on Vercel was stale. It is marked sensitive, so its value could not be compared; it was replaced with the verified local key and the site redeployed. `portalByToken` had swallowed the database error and returned null, which made a server failure look like a dead link. It now throws, and the route answers 503 "temporarily unavailable". Verified the live link loads.

### Logos for hosts' flyers (`cdf5ee2`)
New "Our logos for your flyer" card on the portal, above "Done for now?": preview tiles with PNG/SVG download buttons plus usage guidelines. Variations are listed in `lib/brandAssets.js` and served from `public/brand/`. Ships with the flower icon only (SVG + a 2000px transparent PNG rendered from it). The existing wordmark PNGs are 200-473px and two have solid backgrounds, too small for print, so they wait on exports from the Canva brand kit (the Canva connector needs re-auth).

### Portal prefill from the CRM (`cdf8d8c`)
Portals now open with what the CRM already knows. `pickOrganizer` picks the linked contact tagged `event_host`, or the only linked contact; it returns null when ambiguous, so an attendee never lands in "Your name" (Sprout N Tell Vol. 4, 10 contacts, correctly fills nothing). `portalSeedFromCRM` maps the organizer, their org, and the event onto portal keys. Blank-only via `fillBlanks`, so a host's answers are never overwritten. Two entry points: creating the link in the CRM seeds it, and every portal load backfills blanks server-side (`crmSeedForEvent`), which covers existing portals and organizers linked later. Verified live: Queer Social filled name, email, phone, org, @queer_social, website, member status.

Booking requests already carried their answers into the portal, and approval only flips the event status, so that path needed no change.

### Hosting request form link on the Events page (`426c0ff`)
The Events header shows the public `/book` link with Copy link and Open buttons. Clicking the Requests stat filters the list to pending requests.

### Email alert on each booking request (`c5a22a1`, `3942425`)
Each `/book` submission emails maxperkins@sproutsociety.org (override with `BOOKING_NOTIFY_TO`) from hello@ through the Gmail API, via new server-only `lib/notify.js`. Reply-To is the requester. A failed email never fails the request. "Review in the CRM" first pointed at the app root and landed on the Dashboard; the app now reads `/?event=<id>`, opens that event's page, and strips the param. Two test emails sent; the second pointed at the real Queer Social event so both buttons resolve.

## 2026-09-10: Calendar into the CRM, flyers from email, and the one-screen event dashboard

App code + data. Commits `da3e871` (downloads + links first) and `ae07b74` (the dashboard); `npm run build` passes. Effort: medium for the data work, high for the dashboard.

### Google Calendar is readable (no new setup)
The existing `google-workspace` MCP already carries calendar tools. The real schedule lives on **Sprout HQ - Program Calendar** (`c_ddc75ed1…@group.calendar.google.com`); the hello@ primary calendar is empty. Saved to memory.

### Calendar events landed in the CRM (GGC excluded)
GGC is the daytime resident and Sprout does not run it, so none of its events were imported.
- **Created:** Queer Social Body Wellness Class (9/15), Queer Social - Sober Hangout (9/25), Sing Easy (9/29), Bar Nun (hold) on 10/8 as `pending`.
- **Moved:** Sprout N Tell Vol. 4 from 8/28 to **9/11** (postponed) and back to upcoming; Vol. 5 from 9/25 to **10/23**, renamed "Sprout N Tell Vol. 5 feat. Buzzkill", 6-10pm.
- **Fixed:** 12-Step Group ends at 8:00pm, not 8:30.
- **Skipped:** Pat's All Day Market already existed as Pat's Industry Day.
- Calendar times are room holds that include setup and breakdown, so they can run longer than the public flyer time. Max confirmed that is intended; saved to memory.

### Queer Social flyers pulled from email
Jonathan Winkles (Queer Social) emailed both September flyers to maxperkins@ on 9/5. Downloaded both attachments, uploaded them to the `event-media` bucket, and attached each to its event with the ticket link (`bit.ly/safespacetickets`), a comms entry, and Jonathan on the roster. The same email was logged as a touchpoint on his contact.

### Downloads and links (`da3e871`)
Uploaded files get a Download button. Cross-origin storage ignores `<a download>`, so it uses Supabase's `?download=` param, verified to return `Content-Disposition: attachment`. Links moved to the top of Details.

### The one-screen event dashboard (`ae07b74`)
The five tabs are gone. The event page is now one screen:
- **Status strip:** days out, overdue items, awaiting replies, essentials missing.
- **Booking protocol spine** down the left: the nine portal sections with per-section progress via `sectionProgress()`. Red only when a portal exists and a required answer is missing.
- **Tiles:** Checklist (next 6 open items, tick in place), People (first 5 with RSVP), Links (inline + Add link), Media (thumbnails with download), Communications (latest 3), Details (description, notes, editable recap).
- Each tile footer opens the existing full editor in a popup. The checklist calendar moved into its popup unchanged. `Modal` gained an `xl` size.
- Tile bodies are plain function calls, not nested components, so inline inputs keep focus while typing.
- No schema or data change.

Max's verdict: "this is BEAUTIFUL."

## 2026-09-02 (later) — Rethinking the event workspace: wireframe, not code

Design session. No app code, schema, or data change. One new file: `docs/wireframes/2026-09-02_event-dashboard-wireframe.html`. Effort: high (the decisions here set up a real build).

Max opened with "we need to completely reimagine the new event workspace" — the five-tab version shipped earlier the same day is already the wrong shape. He wants one screen, tiles that open modals, no subtabs. He also said the comms log "can't be a log": retyping conversations is a waste of time, and asked whether iMessage and Instagram DMs could feed it. He stopped the first attempt at building with "do not build anything, we need to brainstorm and probably wireframe first."

### What the reconnaissance turned up

**The events portal he asked for already exists.** `lib/eventPortal.js` is a 391-line field spec: nine sections, twelve required fields, a public form at `/portal/[token]`, a token request API, and `portalProgress()` / `sectionProgress()` already computing completion. It is buried behind a link in the Details tab and drives nothing. That is the actual bug — the protocol every event should follow is written and invisible.

**Discord is real but nearly empty.** Six members, eight text channels correctly filed into categories, zero forum channels. The bot has Manage Channels, so the forum can be created on demand.

### The integration assessment

- **Discord**: fully available today. Bot, MCP, and read access already work.
- **Instagram DMs**: needs a Meta app review for `instagram_manage_messages`, realistically weeks, can be rejected, and only ever sees the org inbox — never Max's personal DMs.
- **iMessage**: impossible from a deployed app. Apple ships no API; the only path is a local agent reading `~/Library/Messages/chat.db` on the Mac, which dies whenever the laptop sleeps.

**The conclusion that matters: the value is in the extractor, not the transport.** Point Claude at a conversation and it reports what changed. That step is identical whether the text came from Discord, a paste of a text thread, or an IG screenshot. So build the extractor once with Discord as the automatic feed and paste-in as a permanent first-class input, and the Meta review becomes optional rather than blocking.

### Decisions Max made

- **All communications migrate to Discord.** Single channel, and the server populates as a side effect.
- **One channel with forum posts per event**, not a channel per event.
- **Outside hosts are not required to join.** The portal stays the intake and front door; the confirmation step points them at the Discord thread. Consequence: the paste path is permanent, not a stopgap.

### The wireframe

Built against the real Vol. 5 event (2026-09-25, 23 days out) with real people from the Vol. 4 roster. Lineup states, Discord messages, and the run of show are invented and labeled as such.

- **The booking protocol becomes the left spine**, not a tile. Nine sections down the side, red where a required answer is missing.
- **Lineup is the largest tile** and carries a per-role rubric — music gets confirmed / set time / tech needs / payout; visual art gets confirmed / hang time / wall space / price list. This makes "2 of 3 musicians confirmed" a computed number rather than a typed one. **This is the piece that does not exist yet and is the real build.**
- **Conversations is a review queue**, not a log: each proposal shows the change, the quote it came from, and who said it. Apply or dismiss. Nothing writes itself.
- **Everything else demotes to a tile** — the checklist calendar moves into a modal, media becomes an assets tile, the run of show assembles from the lineup instead of being entered twice.

### Max's verdict

"A perfect start," with three notes for the next session: there is more information on screen than necessary, it needs leaning out, and it has to be reconciled with the event hosting form. Resuming tomorrow.

---

---

## 2026-09-02 — Events workspace, and the outage that was a paused database

Two threads. `components/AuthGate.jsx`, `components/CRMManager.jsx`, `lib/schemas.js`, `lib/services.js`, one new migration (applied). `npm run build` passes. Effort: diagnose high / fix medium.

### The app would not load, and it was not the app

The CRM sat on its uppercase "LOADING…" splash, including straight from the Vercel link. That screen is `AuthGate`'s `!ready` state, so `getSession()` was never resolving.

`ixdnmjchvjzytyhmripc.supabase.co` returned **Non-existent domain** while `supabase.com` resolved normally, and the Management API timed out too. Supabase tears down the project subdomain when a project is paused, and free projects pause after about a week of inactivity; the last work here was 2026-07-28. Every request the app made resolved to nothing, which is why clicking through from Vercel could not help either. Max hit **Resume** in the dashboard and the project came back `ACTIVE_HEALTHY` with all data intact (3,812 contacts, 15 events).

**The real bug this exposed:** `AuthGate` called `getSession().then(...)` with no `.catch()`, so any auth failure left `ready` false forever and rendered the loading screen indefinitely with no diagnostic. Now it catches rejections, adds a 12s timeout guard so `ready` always flips, clears the timer on unmount, and renders a "cannot reach the database" screen that names the paused-project cause and offers a retry. A future outage explains itself instead of looking like a hang.

### Events became a workspace

The event page had drifted into a calendar plus a checklist, so the only thing it reliably did was attach contacts. It is now five tabs on the event detail page — **Plan · People · Comms · Media · Details** — with counts rendered inline so you can see what an event still needs without opening each one. The tab choice persists for the session.

- **Comms (new).** An event-scoped log of who was contacted, on what channel, and where it stands: sent / awaiting / replied / confirmed / declined, with an awaiting-reply count and a status filter. When an entry names a CRM contact it also writes a touchpoint onto that contact, so the event log and the relationship history cannot drift apart. Free-text recipients keep group blasts and outside vendors loggable.
- **Media (new).** Drag-and-drop uploads into a per-event `event-media` bucket with real thumbnails, plus link-outs for Drive folders and long video. Uploads cap at 25MB and anything larger is steered to a link, since large video does not belong in object storage here. Per-asset notes; removing an uploaded asset also removes the underlying object (best effort, the record stays the truth).
- **People.** The full roster with RSVP toggles, replacing the three-row preview strip.
- **Details.** Description, notes, links, the booking portal, and the **recap** field, which was not editable anywhere on this page before. It warns when a recap exists but the event is not marked completed.

**Data model.** `media[]` and `comms[]` are JSONB-only additions to `EventSchema`, defaulting to `[]`, so existing events validate unchanged and no table migration was needed. The storage bucket did need creating: `supabase/migrations/event_media_storage_bucket.sql` grants public read and restricts writes to `authenticated` — not `anon`, as the older newsletter bucket still does, since the CRM has had a login wall since June. Applied once the project was restored; bucket and all four policies verified.

**A bug caught before it shipped.** The round-trip test found the comms date regex had been written double-escaped (`/^\d{4}.../`), which matches a literal backslash. Every comms entry would have failed Zod and been silently dropped on save — this project's recurring failure mode. Fixed, and both date regexes verified against `HEAD`.

**Verified:** `npm run build` passes; all **15 live events** revalidate against the updated schema with no data loss and both new fields defaulting to `[]`; a malformed date is rejected rather than coerced; the UI channel/status maps were checked against the Zod enums per the schemas-sync rule. The workspace was not driven through the UI (login wall).

**Flagged, not acted on:** four `workspace-mcp` instances were listening on ports 8000–8003, which is what makes the OAuth port drift off 8000 and break Google auth. The other two Supabase projects ("Maxwell Project", "Composer Compass") are still `INACTIVE`.

---

## 2026-08-11 — Events Portal: client-facing booking + intake, linked to the CRM event

New public surface (`/book`, `/portal/[token]`), two API routes, one new table, one storage bucket, plus the CRM-side viewer. `npm run build` passes. Effort: high (a public, unauthenticated write surface on a login-walled app).

**What it is.** A client-facing home for everything about one event. Anyone can request a date at `/book`; that creates a **pending** event in the CRM plus a portal, and hands the organizer a private link. They fill in lineup, setup, sound, ticketing, food, promo, and paperwork over time at their own pace, and it all shows up on the CRM event page.

**1. One field spec, three consumers.** `lib/eventPortal.js` defines 9 sections / 64 fields (`PORTAL_SECTIONS`). The client form, the CRM read-only viewer, and the API's input sanitizing all render from it, so they cannot drift. Adding a field is a one-line change that appears in all three. 11 fields are marked `required` — the "we cannot put this on the calendar without it" set; everything else is planning detail that never blocks a booking.

**2. Access model — secret link per event.** The token in the URL is the only credential and scopes every operation to one portal row. The CRM's tables stay locked to `authenticated`, so all portal traffic goes through `/api/portal/[token]` using the service-role key. An unknown token always returns the same 404, so the endpoint cannot be used to probe for valid links. Staff can rotate a link (killing the old one) or remove a portal from the event page.

**3. New `sprout_event_portals` table.** RLS with an `authenticated_all` policy only — **no anon policy**, matching the other five CRM tables. `data` is `z.record(z.any())` (same pattern as the newsletter's `field_values`), so new fields never need a migration.

**4. New `pending` event status.** A booking request is not a calendar entry. `pending` events never auto-complete, are excluded from the newsletter's upcoming list, render banana on the calendar, and get an "Approve onto the calendar" button on the event page. Fanned out to all the usual sync points: `EventSchema`, `EVT_STATUS_OPTS`/`COLOR`/`TEXT`, `chipColor`, `occurrenceStatus`, the MCP `list_events` enum, and the schema doc.

**5. File uploads.** New public `event-portal-files` bucket for flyers, tech riders, COIs, W9s. Uploads go **straight from the browser** with the anon key rather than through the API, because Vercel caps a serverless request body at 4.5 MB and artwork routinely exceeds that. Files render as links on the CRM event page.

**6. CRM side.** `EventPortalPanel` on the event detail page: completion bar, what is still missing, the private link with copy/open/rotate/remove, "Copy all answers" as plain text, and every answer grouped by section. The events list gets a `▤ %` badge per event with a portal and a **Requests** stat card.

**Verified end to end against the live database**, then all test records removed:

- Request guards: missing required fields, honeypot, malformed email, and a per-email rate limit all reject correctly.
- Input sanitizing: unknown keys, an out-of-enum `select` value, a `DROP TABLE` string in a multi-select, a `javascript:` file URL, and junk keys inside a repeat row were all stripped; `"4"` coerced to `4`.
- Event sync: portal answers push name/date/times/description onto the CRM event, and never clear an event field the portal left blank.
- RLS: with `role anon`, both `sprout_event_portals` and `sprout_events` return **0 rows**.
- Storage: anon upload succeeds, public read returns 200, anon delete is silently blocked by RLS (supabase-js returns no error but deletes zero rows — worth knowing, it looks like success).
- Layout: screenshotted both pages at 1000px and 390px. No horizontal overflow at either width.

**⚠️ Note:** uploaded files sit at public URLs (same as `newsletter-images`), so nothing genuinely sensitive should go through the upload fields. A COI is fine; a passport scan is not.

---

## 2026-07-28 — Events auto-complete + event/org side panels on the dashboard

App code only (`components/CRMManager.jsx`). `npm run build` passes. No schema, migration, or data change. Effort: medium.

**1. Past events auto-complete.** New `autoCompletePastEvents()` runs once on app load, right after events are fetched; it flips state and persists only the changed records.

- One-time events flip `upcoming → completed` the day **after** their date, so an event happening today stays Upcoming all day.
- Recurring series stay Upcoming while they still have an occurrence today or later; they only complete once they run past their `until` date.
- Cancelled events and events with no date are never touched. A toast reports the count.
- Uses a new `localTodayISO()` rather than the app's UTC-based `todayISO()`, which rolls over around 8pm ET and would have completed an evening event mid-run. The auto-complete is strictly more conservative than the rest of the app, so the two can't disagree in a way that causes a wrong write.
- Verified against 9 date cases + live data: 7 events flip on first load (Show n Tell 5/19, Community Game Night 5/26, Sprout Happy Hour 5/28, Sprout n Tell 6/26, Bar Nun Happy Hour 6/30, Sprout N Tell Vol. 3 7/24, Society Sobriety 7/25). The two active recurring series are untouched.

**2. Per-occurrence completion for recurring events.** New `occurrenceStatus(ev, date)` colours each calendar chip by its own date. Past occurrences of a live series read completed (grey) while the series record stays `upcoming` and keeps recurring. **Derived, not stored** — occurrences aren't records (one row + a rule, expanded at render), so nothing accumulates in the DB. The chip popover shows the occurrence's status with a "this occurrence" note.

**3. New `EventDetail` side panel.** Same drawer idiom as `ContactDetail`/`OrgDetail` (overlay, click-outside, Esc). Sections in order: **People** (first 3, then a `▾ Show N more` toggle; rows click through to that contact's panel; ✓ confirmed badge) → **Next Actions** (the event's checklist items, sorted by date with overdue/due-today badges, one-click complete, completed collapsed, `+ Add Action`) → **Event Details** (date/next date, time, location, repeat rule) → Notes / Recap.

**4. Dashboard action rows all open a side panel.** Contact, org, and event actions now behave identically via a single `openAction()`. Org actions render `OrgDetail` instead of navigating to the Orgs page; event actions render the new `EventDetail`. The 🗓 Upcoming Events card rows open the event panel too. **Open in Events →** deep-links to that event's page via a new `pendingEvent` handoff, mirroring the existing `pendingDetail` pattern for contacts.

**Bug fixed along the way:** `OrgDetail.moveSegment` called `setSegMenuOpen`, a setter that only exists in `ContactDetail` — it would have thrown a `ReferenceError` on any "Move to" click. Latent until this session surfaced the panel on the dashboard.

---

## 2026-07-28 — Thank-you notes: two deliverables, zips re-synced to CRM drafts

Deliverable files only (`virtual-agency/employees/Communications/deliverables/`). No app code, DB, or schema change. Effort: low.

- **Split into two clearly-named deliverables:** `sprout-thank-you-note-vol1-2` (the first note — thanks Vol. 1 & 2, invites Vol. 3) and `sprout-thank-you-note-vol3` (the new post-Vol.-3 note — thanks Vol. 3, invites Vol. 4). Removed the old combined `sprout-thank-you-note.zip`.
- **Discovered these notes are CRM newsletter drafts** in `sprout_newsletters`: `nl_june_2026_quick_2` (subject "A Sprout Thank You Note") and `nl_aug_2026_quick` (subject "A Sprout Thank You Note Vol. 3"). Save draft re-bakes the current HTML into `data.html`.
- **Re-exported the live baked HTML straight from the CRM** into the two deliverable `.html` files and rebuilt both `.zip`s (throwaway service-role Node script from `mcp/`, deleted after) — so each zip = exactly its saved CRM draft, not a drifted standalone copy.
- Proofread pass on the first note (signup→sign up, comma/date fixes, parallelism in the membership list). The Vol. 3 draft still has open copy issues (Max's own copy) — flagged, fix deferred to his go.
- **Workflow note:** the `.html`/`.zip` deliverables are export snapshots and drift the moment the CRM draft changes. The CRM `data.html` is the source of truth; "Copy HTML" in the editor is the always-current upload path; "re-export the thank-you notes" re-syncs the files.

---

## 2026-07-28 — Newsletter: drag-to-reorder sections

App code only (`lib/newsletter.js` + `components/CRMManager.jsx`). `npm run build` passes. Effort: medium.

- **New feature:** newsletter content sections are now click-and-drag rearrangeable in the editor. Each block renders as a card with a **⠿** drag handle; drop above/below another to reorder, and the live preview + saved draft reflect the new order.
- **Order persists** in `field_values.section_order` (an array of block ids) — rides the existing save path, no schema/DB migration (`field_values` is `z.record(z.any())`).
- **Reorderable blocks — Monthly Roundup:** Featured event · Announcement · Membership · Marketing · Scholarship · Community spotlight · Events. **Quick Hit:** Announcements · Upcoming. Masthead/intro (top) and footer (bottom) stay pinned.
- **Renderer refactor:** `buildCompact()`/`buildQuickHit()` now assemble content from a `blocks` map joined in `orderedBlockIds(v.section_order, ...)` order. New exports in `lib/newsletter.js`: `COMPACT_BLOCKS`, `QUICK_HIT_BLOCKS`, `COMPACT_FIXED_TOP/BOTTOM`, `QH_FIXED_TOP/BOTTOM`, `orderedBlockIds` (keeps saved ids that still exist, appends any missing block, ignores stale/foreign ids — so existing drafts render unchanged until dragged).
- **Editor refactor:** the per-field render became a `renderField(sec)` helper; the Sections card now renders fixed-top fields → draggable block cards (native HTML5 drag, same pattern as the events calendar; only the handle is `draggable` so textareas stay usable) → fixed-bottom fields.
- Verified: node render tests for default order, full reorder, partial/foreign orders, and Quick Hit; footer + `#events` anchor each appear exactly once. Build passes.

---

## 2026-07-28 — Intake-sheet sweep: +29 new contacts, 5 alt-emails merged

Data-only. No app code, repo, or DB-schema change. Effort: medium.

- Swept all four SnT / Sprout By Day intake sheets (Interest Form, Sprout By Day, 6/26 Kiosk incl. 7/24 Vol. 3 rows, 5/19 Check-In) using the cached hello@ OAuth token (google-workspace MCP fallback).
- Collected 104 unique emails → matched against `sprout_contacts` (email + `data.email` + `data.alt_emails`) → 37 not present.
- **29 new contacts created** via a throwaway service-role script mirroring `saveContacts` (real Zod validation, 29/29 valid): segment `community`, type `attendee`, status `warm`, `how_heard` filled, source note + dated touchpoint (event = Sprout N Tell Vol. 3, 2026-07-24). Sources: 27 kiosk sign-ins + Maia Miller & Morgan Kaenzig de Denus (interest-form + kiosk) + Shradha Sardana (interest form).
- **5 alt-emails folded into existing records** (not duplicated, via `jsonb_set` on `data.alt_emails`): Camilla Starling, Remy Litvin, Kingsley Udoyi, Mac, Nina Bonetti.
- **3 skipped:** `jshgdgsh@` (Jason X junk), `maxperkins@`/`maxwellhperkins@` (Max/test rows).
- Two name flags left blank rather than guessed: Delina (`drosebart@`) and Ri (`rilotzmusic@`) signed in first-name-only.
- All throwaway scripts deleted after the run.

---

## 2026-07-24 — TV slides: real QR codes, sizing polish, + hosted looping deck

Design deliverable only (`virtual-agency/employees/Design/deliverables/tv-slides/` + hosted copy in `public/`). No CRM app code, schema, or DB change. Effort: low. Commit `75e95af`.

- **Real QR codes** on slides 01/03/04 (were placeholder/wrong): slide 01 = sign-in/program-notes QR, slide 03 = interest-form QR, slide 04 = co-working interest-form QR. Encoded each source PNG to a base64 data URI so slides stay self-contained. Source PNGs committed in `sign-in-kiosk/`.
- **Bigger QRs:** `.qr` block 19→25vw, `.qr img` 16→23vw on 01/03/04.
- **Slide 01 sizing/spacing** to match slide 03: headline restored 5.2→6.6vw; accent rule back to the default 2.4vw margins; `.row` changed to `align-items:flex-start` (the big gap under the rule was the short text column centering against the tall 23vw QR); showcase line bumped 1.85→2.3vw.
- **Hosted looping deck** `public/sprout-tv.html`: a self-contained deck of all 4 slides as stacked `srcdoc` iframes (exact per-slide fidelity, dodges the comment-split trap), with 12s/slide, 0.9s cross-fade, infinite wrap, progress bar + dots, and Space/arrows/F/click controls. Served publicly by the deployed CRM at `/sprout-tv.html` (bypasses the login wall). The hosted deck is a build-time snapshot; rerun the build to refresh after editing slides.

---

## 2026-07-24 — Sign-in program notes: new Sprout N Tell lineup + removed the landing tab bar

App-adjacent file only (`public/sprout-sign-in.html`). No CRM app code, schema, or DB change. Effort: low.

- **Artist swap** in the Welcome-tab program: Michael NeJame → **Rachel Long**, Tim Smith → **Natasha Nesari**, Alexandra Galvis → **Alex Lo Grasso**. Removed the old artists' Venmo/IG pills (would misroute tips). PictureManBob + Jaclyn unchanged.
- **New links/handles:** Rachel → linktr.ee/buzzkillnyc; Natasha → IG @natashanesss; Alex Lo Grasso → lograsso.weebly.com + IG @Alex.lo.Grasso.
- **Music:** removed Proactive Panic, kept ClassV, added **Jared Luís** (jaredluis.com + IG @jaredluismusic), **Rune Puzzles** (solo.to/runepuzzles), **Drifting Petals** (IG @bethsoulden).
- **Scroll fix attempt:** the four landing tabs wrap to two rows on mobile, so the program page could open scrolled down to the Host/Donate row. Made `show()` blur the active field + re-apply scroll-to-top across the keyboard-dismissal reflow. It didn't hold for Max.
- **Tab bar removed:** deleted the Welcome/Membership/Host/Donate `.tabs` div from `#step3` so after sign-in the page shows only the program. The other panels still exist (hidden), so nothing is lost.
- Commits: `37ddba8`, `e43e6fc`, `7d96f15`, `e0808eb`.

---

## 2026-07-24 — TV slideshow finalized: cut to 4 slides, all copy rewritten, Host slide redesigned

Design deliverable only (`virtual-agency/employees/Design/deliverables/tv-slides/`). No app code, CRM data, or DB change. Effort: low.

- **The ask:** a link to view all slides at once, then a long series of live copy/layout edits to finalize the deck.
- **Cut from 6 slides to 4.** Deleted the standalone Sprout N Tell slide (its welcome moved onto slide 01), deleted the standalone Hosting slide, and repurposed the Membership slide into the Host slide (pricing removed). Final order: **1 Welcome · 2 Our story · 3 Host at Sprout Society · 4 Sprout By Day** (`01-welcome`, `02-story`, `03-host`, `04-sprout-by-day`).
- **Slide 01 (Welcome):** headline "Welcome to Sprout N Tell!" (one line), showcase copy, QR **placeholder** on the right, footer → "Instagram: sproutsocietyorg".
- **Slide 02 (Our story):** header → "In honor of Russell Efros"; removed the impact stats and the QR; new thank-you body (bigger, 2.7vw); embedded the new `SproutSociety-icons_Flower.svg` in the upper-right as an isolated base64 data-URI.
- **Slide 03 (Host):** "Host at Sprout Society", eyebrow "Build your community here", grow/host-your-thing copy, QR caption "Let us know!"; tried several color schemes, landed on black bg + acid-green accent.
- **Slide 04 (Sprout By Day):** header "Your space to work, create, and hang!", new amenities + Tue/Thu-open / Mon-Wed-Fri-by-appointment copy, QR caption "Fill out the form".
- **Body text on slides 3 + 4 bumped to 2.3vw.** Fixed several typos in supplied copy (gift, coffee, Wednesdays, dream).
- **Hygiene:** every rename updated its in-file `TV SLIDE NN:` comment, the `_preview.html` grid (4 tiles), and `README.md` (4 files, port 4100, history log).
- **Preview** served on **port 4100** (`http://192.168.50.65:4100/_preview.html`) — an orphaned prior server is stuck on 4000.
- **⚠️ Open:** all three QR codes are placeholders / point at the wrong URL (membership) — need the real lineup, hosting-inquiry, and Sprout By Day form URLs before the deck ships.

---

## 2026-07-20 — Events page: calendar view (month grid) with click-popover and drag-to-move

App code only (`components/CRMManager.jsx`; `npm run build` passes). No schema change, no data change. Effort: medium.

- **The ask:** the Events page should be a calendar, not a list — events placed on a month grid.
- **What shipped:** a **🗓 Calendar / ☰ List toggle** in the Events toolbar, defaulting to Calendar (choice persists in `localStorage` `sprout_evt_view`). The List view is unchanged and still available.
- **Month grid** reuses the existing `.cal-*` styles from the checklist calendar: ← → month nav + a **Today** button, today's cell highlighted, search + status filters apply.
- **Recurring events expand to every occurrence in the visible month** (not just the next one) via a new module-level `occurrencesInRange(ev,startISO,endISO)` helper that walks `nextOccurrence` and respects `weekday`/`until`. Chips are color-coded by status (cyan upcoming / grey completed / fuchsia cancelled), show `start_time` + a 🔁 marker for recurring series.
- **Click-popover (mirrors the checklist calendar):** clicking a chip opens a popover with the event name, a **Date picker** to change a one-time event's date (persists), **View event page →**, and **Edit**. Recurring events show their recurrence summary instead of a date field, with a note to edit the series. Click off to close.
- **Click-and-drag** a one-time event to another day to move its date; cells show a dashed-cyan outline while dragging. Recurring events are not draggable (a drag would shift the whole series).
- **Cross-browser drag:** `onDragStart` sets `dataTransfer.setData("text/plain", id)` + `effectAllowed`, and the day cell reads it on drop — required for Safari to start/complete a native drag (Chrome worked without it). Harmless in Chrome; the drop handler ignores anything that isn't one of our events.
- **Verification:** `npm run build` passes. Not driven in the UI beyond a live dev server (login wall); Max confirmed the popover + drag work in the VS Code browser.

---

## 2026-07-16 — Fix: organization next actions never reached the dashboard

App code only (`components/CRMManager.jsx`; `npm run build` passes). No schema change, no migration. Effort: diagnose medium / fix low.

- **The bug:** org next actions never appeared on the dashboard. Orgs write to one place and the dashboard read from another. Confirmed against live data: **11 orgs have a real next action, and all 16 have `next_actions` array length 0.**
- **Root cause.** Orgs store a single current action in the flat `next_action` / `next_action_date` fields, archiving completed ones to `next_actions_log`. That is the deliberate design, and every other surface follows it: the MCP's `set_next_action` documents "for orgs it sets the flat fields only", its `list_upcoming_actions` reads `if (!o.next_action || !o.next_action_date) continue`, and `OrgDetail` never renders an array. The dashboard's org loop read **only** `o.next_actions`, with none of the flat-field fallback its contact loop has one line earlier. The array is always empty, so the loop always produced nothing.
- **A second bug hid the first.** `OrgSchema` has no `next_actions` field, so the two places `OrgDetail` did try to write an array were being **silently stripped by Zod on every save** — the schemas-sync trap.
- **🔴 Why "just add `next_actions` to `OrgSchema`" would have been the wrong fix.** Those writes use `mergedNas`, which appends but never completes, and **no org code path marks an array entry completed** (`completeAction` clears only the flat fields). Unblocking the schema would make every touchpoint-with-an-action append an entry that could never be cleared, piling onto the dashboard permanently. The lesson: when two surfaces disagree, fix the one that departs from the design the other surfaces already share, rather than the one that looks one field short.
- **The fix — make the dashboard read what orgs actually write.** The org loop (`CRMManager.jsx` ~line 1237) now reads the flat fields, matching the MCP's predicate exactly, with a comment explaining why there is no array. Removed the two vestigial `next_actions` writes (already inert) so a future schema change cannot silently reintroduce the accumulation bug.
- **Result:** all 11 existing orgs light up on reload. 7 overdue (the field we tend, Bar Nun, Mama Recess, The Recess Lab, Comadre Crafts, Regulate2Elevate, TOLK), 3 in the 14-day card (Buzzkill NYC 7/17, Floorwork Arts Collective 7/20, Sober Supper Club 7/24), 1 future (Dance Support NYC 10/01). The 5 orgs with no action stay correctly excluded. The render path already supported org actions (🏢 badge, click-through to Orgs), so only the collection step was broken.
- **Verification:** `npm run build` passes; the read path (`mergeOrg`) confirmed to supply both fields; the MCP's `list_upcoming_actions` — an independent working surface using the identical predicate — returns all 10 in-window org actions live. The UI was **not** driven, since the dashboard sits behind the login wall.
- **⚠️ Junk data flagged:** `org_field_we_tend` has the action `"sdf"` dated 2026-05-05 and will now show as 72 days overdue. Looks like test data worth clearing.

---

## 2026-07-16 — Sprout Society TV slideshow (six standalone slides + preview page)

Design deliverable only, in `virtual-agency/employees/Design/deliverables/tv-slides/`. **No app code, CRM data, or DB change**; `public/` is byte-for-byte untouched. Effort: medium.

- **The ask:** update the HTML shown on the TV at Sprout N Tell, add slides for the other facets of Sprout Society, and make it a looping slideshow.
- **The original was not recoverable.** Searched the repo, git history, other project folders, Downloads, and published artifacts. `sign-in-kiosk/welcome-flyer.html` is the printable QR flyer, not a TV slide. Rebuilt from scratch per Max.
- **Built as one looping deck, then split into 6 standalone files** at Max's request so each can be iterated on in isolation: `01-welcome` · `02-story` · `03-sprout-n-tell` · `04-sprout-by-day` · `05-membership` · `06-hosting`. **The combined deck was deleted rather than kept alongside**, to avoid the mirrored-copy drift this project keeps hitting. The 6 files are the source of truth; the recombine spec (12s/slide, 0.9s cross-fade, infinite wrap, progress bar + dots, space/arrows/F, click-advances) lives in a new `tv-slides/README.md`.
- **A QR code on every slide**, since nobody can click a TV: donate, sign-in + program, membership (×2), hosting form. Each QR was **decoded and confirmed to match the URL its caption promises**, and all 4 destinations return 200.
- **Self-contained:** logo and QRs inlined as base64. Only external dependency is the Lato webfont, which falls back to a system sans offline. Designed 16:9, sized in `vw` so it scales to any TV (verified at 1920×1080).
- **No invented facts:** copy from `Communications/foundational-language.md`, pricing from the live `public/sprout-sign-in.html` CONFIG, next Sprout N Tell date from the CRM (`list_events`). Only the whitelisted stats (5,000+ served / 50+ programs / $120K to 32 artists).
- **Filed under the Design employee**, not Communications and not a new employee: Design's job description already owns "every surface ... event flyers ... delivery slides", names self-contained brand-palette HTML as its primary tool, and lists "slide 16:9" as an output standard. Comms owns the words, Design owns the HTML. Created `Design/deliverables/` (its first) and logged the work in Design's `work-log.md`.
- **🔴 `public/` is a reserved Next.js folder and its name is not configurable.** Renaming it to `sprout-marketing` 404'd `/sprout-sign-in.html`, `/sprout-tv.html`, and `/sprout-logo.png` (confirmed live against the dev server), which would have broken the kiosk page that the **printed event QR flyers** point at. Reverted. To group marketing files under a URL, use a **subfolder** (`public/marketing/`), never rename `public/`.
- **Four bugs, all caught by screenshotting rather than trusting the code:** (a) the logo stretched to 1690px wide against its true 2.12 aspect, and (b) the acid rule silently collapsed to `height:0` — both because the slide is a `flex-direction:column` container where children stretch and shrink on the cross axis; fixed with `align-self:flex-start` and `flex-shrink:0`. (c) The split regex matched a literal `<section class="slide">` inside the deck's **own head comment**, so slide 1 shipped with comment prose in its body and rendered invisible, while hitting exactly 6 matches by coincidence so the count assertion passed. **A passing count is not a passing parse.** (d) Preview tiles didn't fill their frames (fixed scale vs fluid tile), visible only on the light slides.
- **Preview:** `_preview.html` is a contact sheet with all 6 slides live in iframes at a true 1920×1080, scaled down. Because Max works from a **Mac terminal over SSH** (no VS Code PORTS panel), the files can't be opened by path. Serve with `python -m http.server 4000 --bind 0.0.0.0` from the folder, then open `http://192.168.50.65:4000/_preview.html` on the Mac. Windows Firewall already has an inbound Allow rule for Python on the Public profile (the active network), so no firewall change is needed. Fallback: `ssh -N -L 4000:localhost:4000`.
- **Open items:** the Sprout N Tell date is hardcoded (Vol. 4 = 2026-08-28); `04-sprout-by-day`'s QR points at membership pending a verified form URL; the accent rotation deviates from the brand rule (02 and 03 are both fuchsia); each file carries its own copy of the shared `<style>` block.

---

## 2026-07-14 — Trello board rebuild + events calendar + recurring-events feature

Three asks in one session. Trello work is MCP-orchestrated (no app code). Recurring events IS app code (`lib/schemas.js` + `components/CRMManager.jsx`; `npm run build` passes). Effort: medium.

- **Rebuilt the 🎨 Creative Hub Ops Center board** (`6a564ec2e31b2ffa613236df`) from AI-generated template cruft into a useful, employee-organized board. Archived all 6 old lists + 19 template/example cards. New 9 columns: **🎯 This Week** (global to-do) · **📚 Resources & Links** · **📣 Communications · 🌱 Outreach · 🎪 Events · 🎨 Design · 💛 Grants · 🤝 CRM · 📱 Social Media** (one per virtual employee, incl. the 3 not-yet-built). Seeded each employee column with a 📌 role card + real starter tasks; Resources holds all Drive links + the 8 Team Shared Drive folders; This Week holds current priorities. Labels: To Do / Doing / Done / Blocked / 🔴 Priority / 📅 Event / 🔁 Recurring.
- **⚠️ Trello API quirks (hard-won):** lists insert at the **far LEFT** (pos halves each time) so to get left-to-right order you must **create them in reverse**; there is **no list-reorder tool** and no rename-list tool (only archive + create). Cards **append at the bottom** (opposite of lists). Card names/descriptions are **plain text** — `&amp;` renders literally (use a bare `&`). Deleting = archiving (recoverable).
- **Built a Trello events calendar** — 34 dated event cards in 🎪 Events (Calendar view is board-wide, renders any card with a due date). Reconciled a pasted May event list against the 12 CRM events: 6 were on the list but NOT in the CRM (flagged ⚠️ on the card), 12 CRM events linked by `evt_` id, plus 11 individual Friday cards for the 12-Step group. Past events marked `dueComplete` so they don't show as overdue-red. **Calendar view must be enabled in the Trello UI** (no API toggle).
- **Auth hardening (memory):** updated `workspace-default-account.md` to a HARD rule — **always hello@sproutsociety.org, NEVER fall back to maxperkins@** (its OAuth re-auth is broken on the Mac-via-Remote-SSH-into-Windows setup and throws "Access blocked / Missing client_id"). If hello@ gets a 403, the fix is to **share the file with hello@**, not switch accounts.
- **🆕 Recurring events (app feature).** `EventSchema` gained `start_time`, `end_time`, and a `recurrence` object (`RecurrenceSchema`: frequency daily/weekly/biweekly/monthly + weekday + optional `until`); null = one-time. `CRMManager.jsx` got `nextOccurrence()` / `eventDisplayDate()` / `recurrenceSummary()` / `fmtTime()` helpers, a **Repeats** control (frequency + day-of-week + start/end time + repeat-until) in the event editor Overview tab, and 🔁 badges + next-occurrence dates in the Dashboard "Upcoming", the events list, and the detail header. Upcoming lists compute the next occurrence so recurring events stay current instead of going stale. One record, no duplicate rows.
- **Added two CRM events** via `execute_sql` (no MCP event-write tool): **`evt_12step_weekly`** — 12-Step Group, recurring weekly Fridays 6:30–8:30pm at Sprout Society (series start 2026-07-17); **`evt_sing_easy_20260714`** — Sing Easy, 2026-07-14 at 7:00pm (also added as a Trello card).
- **Note:** Trello calendar + CRM are separate stores now — CRM holds the recurrence rule (source of truth), Trello has fixed dated cards. Auto-sync (CRM recurring event → Trello cards generated forward) is deferred.

---

## 2026-07-14 — Connected Trello (new `trello` MCP server)

Config/infra only — `.mcp.json` + new `mcp/trello-launch.cmd`. No app code, CRM data, or DB change. Effort: diagnose medium / fix low.

- **Connected Max's Trello account** as a new `trello` MCP server (`@delorenj/mcp-server-trello`, npx/stdio, 45 tools — boards/lists/cards/checklists/labels/members/comments/create+move+update). Credentials: a Trello Power-Up ("Sprout Society Ops") API Key + Token, stored via `setx` (same mechanism as Discord/Givebutter/Slack).
- **Blocker — Windows `sshd` environment cache.** Max is on a Mac via VS Code Remote-SSH into the Windows host, so MCP servers run on Windows. After `setx` + full restart + kill-server-on-host, the two new Trello vars still read empty in-process (→ Trello 401), while `[Environment]::GetEnvironmentVariable(…,'User')` confirmed both were correctly in the registry. A process-env dump showed older MCP tokens present but Trello empty — proving Windows OpenSSH `sshd` snapshots the user env at service start and serves that frozen block to every new SSH session. `setx` writes the registry, but sshd won't serve new vars until sshd restarts.
- **Fix — registry-read launcher.** `mcp/trello-launch.cmd` reads `TRELLO_API_KEY`/`TRELLO_TOKEN` straight from `HKCU\Environment` via `reg query` at spawn, then runs the npx server. `.mcp.json`'s `trello` entry is `cmd /c mcp\trello-launch.cmd` — no `${VAR}` expansion (which pulls the stale sshd env), no secret in the file (safe to commit), no restart/admin needed. A plain window reload brought Trello up; `list_boards` succeeded (🎨 Creative Hub Ops Center + demo board).
- **CRM integration mapped, not built** (Max chose connect-only): event checklists → dated cards; CRM `next_actions[]`/overdue → follow-up cards; Trello intake list → `sprout_contacts`. All MCP-orchestrated, no app code.
- **⚠️ Rotate the Power-Up Secret** — it appeared in a screenshot. **Lesson:** after `setx`, a new var reading empty in-process while older MCP tokens resolve = the sshd env cache; restart sshd/reboot, or read the var from the registry in a launcher.

---

## 2026-07-14 — Event checklist template + import feature + Event Manager virtual employee

App code (`components/CRMManager.jsx`; `npm run build` passes) + virtual-agency scaffolding. Effort: medium.

- **Derived a reusable Sprout N Tell checklist template from real data.** Queried `sprout_events` for the Sprout N Tell / Show n Tell events (Show n Tell 5/19 `evt_mordmhe4e6nj`, Sprout n Tell 6/26 `evt_mpn2a3rtn29n`, Vol. 3 7/24 `evt_mr0xmugdqidy`, Vol. 4 8/28 empty), computed each recurring item's lead time from the real due dates, and consolidated into a 23-item template grouped by phase (Lineup → Promo/systems → Production planning → Setup prep → Day-before → GAMEDAY → +7 Thank-you follow-up). Excluded per Max: Outdoor Smoke Ash Tray, Garbage cans, Send out zoom link.
- **New app feature — Import checklist template.** Added `EVENT_CHECKLIST_TEMPLATES` constant (offset = days relative to event date), a `shiftDate(baseISO, days)` helper (noon-anchored, TZ-safe), and `importChecklistTemplate()` in `EventEditPage`. A 📋 Import box at the top of the event Checklist tab shows an import button per template, disabled until the event date is set (no native `alert`). Import auto-dates every item off the event date and skips items already present (re-import safe). The detail-page calendar renders checklist items by date, so imported items populate the calendar automatically — no calendar change needed.
- **Created the Event Manager virtual employee** (4th agent) under `virtual-agency/employees/Events/`, mirroring the Outreach pattern: system prompt (event lifecycle Scope → Plan → Lineup → Prep → Gameday → Close-out; no-fabrication rule; raw-SQL-last-resort since there's no MCP event-write tool; scope boundaries), job description, work log, empty briefs/sprints.
- **The checklist template lives in the employee's deliverables** (`deliverables/sprout-n-tell-checklist-template.md`) as the source of truth; the app's `EVENT_CHECKLIST_TEMPLATES` constant mirrors it (cross-referenced both ways). Updated `virtual-agency.md` roster, handoff note, and build order.

---

## 2026-07-14 — Intake-sheet sweep for new CRM contacts + Syd duplicate merge

Data-only via the `google-workspace` + `sprout-crm`/`supabase` MCPs, all as hello@sproutsociety.org. No app code, repo, or DB-schema change (delivery slide only). Effort: medium.

- **Ask 1:** "are there any new emails from any sheet to add to the CRM." Read all four live intake sheets (Interest Form, Sprout By Day, 6/26 kiosk Sign-Ins, 5/19 Check-In) and matched all ~66 emails — including alternate login/typed variants — against `sprout_contacts` in one `execute_sql`.
- **Result:** exactly one genuinely-new email — **tarn** (`tarinis224@gmail.com`), Interest Form 7/10, Attending. Created `ind_tarn` (warm/`attendee`). Everything else already present; Nina's/Mac's/Kingsley's alt emails resolve to existing records. Sprout By Day post-7/7 rows are `maxwellhperkins@` test junk; kiosk + 5/19 Check-In had nothing new.
- **Ask 2:** "yes merge [the duplicate Syd], and add 1 email." Two Syd records (`ind_mpvhkubvpq7c` older w/ phone+zip + typo'd `sydbeyfox55@`; `ind_syd` newer w/ correct `sydneyfox55@` + 5/19 touchpoint). Folded into the older record via `execute_sql`: correct `sydneyfox55@` as primary, warm status, 5/19 touchpoint + `sprout_n_tell` tag, and the typo'd `sydbeyfox55@` kept in a new `data.alt_emails` array (the "add 1 email"). Deleted `ind_syd`.
- **Net CRM change:** 1 new contact (tarn) + Syd deduped to one record carrying both emails.
- **Reaffirmed:** the "sync the SnT list" dedupe must match alternate email variants, not just the promoted `email` column.

---

## 2026-07-07 — Consolidated the Sprout N Tell lists to one master + synced it into the CRM

Data-only via the `google-workspace` + `sprout-crm`/`supabase` MCPs, all as hello@sproutsociety.org. No app code, repo, or DB-schema change (delivery slide only). Effort: medium.

- **Asks (in sequence):** merge the 6/26 kiosk "Sprout Society — Sign-Ins" sheet into the master; check all Sprout N Tell lists and make it so there's only one; add everyone on the list to the CRM if not already there.
- **6/26 kiosk merge:** already fully merged — all 17 rows present in both tabs of the master (Jason X excluded as junk). Reported instead of duplicating.
- **"Only one list":** the master "CHECK INS Sprout n Tell — Email List (Participants & Attendees)" (`1WlbcQHX56WQe1VMgWz8j1HgGn6JhIeH0pAuHCBkPiRs`) IS the single consolidated list. The other 3 SnT sheets are live intake sources (Interest Form responses, 6/26 kiosk Sign-Ins, 5/19 Check-In responses) that keep appending and can't be deleted without breaking their forms/kiosk. Max chose keep-as-is (re-merge on demand).
- **Brought the master current:** added 3 interest-form responses that landed 7/4–7/7 to both tabs — Beth Graybill (showcasing/music), Natasha Nesari (showcasing/art), Ryan Baladez (attending). Master List → 63 rows, Campaign Monitor Import → 55.
- **CRM sync (dedupe by email):** SQL lookup of all 63 emails against `sprout_contacts` → 58 already present. Created Ryan Baladez (`ind_ryan_baladez`). Nina's 2nd email already documented on her record; Jason X junk skipped.
- **Duplicate caught + fixed:** created a second Natasha Nesari (`ind_natasha_nesari`) because the email dedupe missed her existing record (`ind_mr3up0m26qfe`) — Max had added her email after the initial scan. The MCP merge-by-id tool errored "No contact found" on a valid id, so used raw `execute_sql` to fold the note/phone/touchpoint into the original and delete the duplicate.
- **Net:** Ryan Baladez is the only genuinely-new CRM contact.
- **Lessons:** email-only dedupe can miss a record whose email was just added; `create_or_update_contact` merge-by-id can reject a valid id → SQL is the reliable fallback for merge+delete.

---

## 2026-07-07 — Added two Sprout By Day form responses to the CRM, tagged coworking

Data-only via the `sprout-crm` MCP. No app code, repo, or DB-schema change (delivery slide only). Effort: low.

- **The ask:** "add two new emails from the Sprout by Day response form and tag them with the coworking label."
- **Source:** read the "Sprout By Day Interest (Responses)" sheet (`19hukQBf8S-adVLd-Zlo0rY9x22weEJtq8ZIYGFUYcUc`) as hello@. 6 rows, but 3 were `maxwellhperkins@gmail.com` test rows with junk data — skipped.
- **Two real new responses added as contacts:**
  - **Brooke Lynn Flores** (`ind_brooke_lynn_flores`) — brookelynnflores@gmail.com (7/6; 1-2×/week, by herself, first-time free pass, creative field).
  - **Kelly Yin** (`ind_kelly_yin`) — yin_kelly@outlook.com (7/7; 1-2×/week, by herself, monthly membership).
- **Label:** "coworking label" = the `coworking` `relationship_types` value (added the prior session). Both got `relationship_types:["coworking"]`, `relationship_status: warm`, `how_heard: "Sprout By Day interest form"`, form details in notes, and a dated touchpoint.
- **Dedupe:** `check_existing` on both names + emails returned 0 matches — net-new.
- **Note:** both defaulted to the Community base segment; renameable if a different bucket is wanted.

---

## 2026-07-07 — Added a "Coworking" contact relationship type/category

App code + schema + MCP + docs (`lib/schemas.js`, `components/CRMManager.jsx`, `mcp/server.js`, `docs/CRM-db-schema.md`; `npm run build` passes). Effort: low.

- **The ask:** "we need to add a coworking category for the community bucket."
- **Interpretation:** a relationship type (sub-label/category on a contact), not a new bucket tab — for people who come to Sprout Co-Working. Applied on top of a contact's base bucket, filterable like the other types.
- **Change — `coworking` added (after `attendee`) to the `relationship_types` enum in the four schemas-sync points:**
  - Zod enum in `lib/schemas.js`.
  - `REL_TYPES` label map in `CRMManager.jsx` → "Coworking" (auto-flows into the Add/Edit picker, detail panel, list chips, Type filter).
  - Both MCP `inputSchema` enums in `mcp/server.js` (`search_contacts` filter + `create_or_update_contact` merge).
  - Enum row in `docs/CRM-db-schema.md`.
  - Bonus: coworking synonyms added to the import map `_RELTYPE_MAP` (`co-working`/`coworker`/etc. → `coworking`).
- **Additive, JSONB-only, zero migration.** Not bucket-scoped — types apply to any contact (a Community coworker just gets the tag). A separate Coworking tab/bucket would be a bigger, different change.
- **⚠️ Reload the VS Code window** so the running MCP server picks up the new enum.

---

## 2026-07-07 — Members bucket reworked into an additive flag (member + base bucket coexist)

App code + schema only (`lib/schemas.js`, `components/CRMManager.jsx`, `app/api/send/route.js`; `npm run build` passes). Effort: medium.

- **The ask:** any contact can be added to the Members bucket while *staying* in their previous bucket (Community/Donor/Prospect). The prior session's design made Members a fourth mutually-exclusive `segment` value, so moving someone to Members removed them from their base bucket — the opposite of what's wanted.
- **Fix — Members is now a separate boolean, not a segment value:**
  - **Schema:** `segment` enum back to `["community","donor","prospect"]`; new additive `is_member` boolean (default `false`). Verified 0/3772 contacts were on the old `member` segment, so no migration needed.
  - **Constants:** `SEGMENT_OPTS` (base-bucket radio) = community/donor/prospect; new `BUCKET_OPTS` (community · member · donor · prospect) drives the tab row + send-list dropdown.
  - **Filtering/counts:** new `inBucket(c,seg)` helper (member → `is_member`, else base `segment`); `segCounts` counts a member in both their base bucket and Members.
  - **Detail panel:** base-bucket badge + a `★ Member` badge when flagged; Move-to menu keeps base moves and adds a `★ Add to Members / ✕ Remove from Members` toggle (`is_member` only, base untouched).
  - **Add/Edit modals:** base-bucket radio + a new `★ Also a Member` checkbox that stacks on top; `+ Add to Members` seeds `is_member:true` in the Community base bucket.
  - **Newsletter send:** the in-app `segCount` and the server route `fetchRecipients` both resolve the `member` bucket via `data.is_member`, so a Members-only blast pulls everyone flagged regardless of base bucket.
  - **Import:** a coerced `segment:"member"` is translated to `is_member=true` (base bucket preserved).
- **Carry-overs:** MCP `create_or_update_contact` still can't set `is_member`; membership stays a manual label. The user also added a `coworking` value to the contact `relationship_types` enum (intentional).

---

## 2026-07-07 — Fixed google-workspace OAuth for SSH-remote + found Sprout By Day form

Config/infra + memory only, no app code, CRM data, or repo change (delivery slide is the only committed file). Effort: diagnose medium / fix low.

- **The ask:** locate the "Sprout By Day" interest-form responses, and default to `hello@sproutsociety.org` for Workspace work (maxperkins@ as fallback).
- **Answer:** "Sprout By Day Interest (Responses)" sheet (`19hukQBf8S-adVLd-Zlo0rY9x22weEJtq8ZIYGFUYcUc`) + the form "Sprout By Day Co-Working" (`1hyAj-tEpNQkez_W81xXDDQw8gYnIvSSHqyxVu5SYD58`), both owned by hello@, created 2026-07-06.
- **The blocker (google-workspace re-auth kept failing) took three stacked fixes:**
  1. **Port drift** — three stale `workspace-mcp.exe` processes competed for the OAuth callback port, so a fresh instance drifted from the registered 8000 to 8002 → `redirect_uri_mismatch`. Killed all three + reloaded the window → one instance rebinds 8000.
  2. **URL truncation** — Windows browser auto-open / manual paste cut the OAuth URL at the first `&` → "Missing required parameter" (client_id / redirect_uri).
  3. **Root cause: Mac via VS Code Remote-SSH** — the callback server listens on the remote Windows `localhost:8000`, unreachable from the Mac's browser. Fixed by forwarding port 8000 (PORTS panel) and serving a one-button launcher page (`scratchpad/auth-server.js`, Node http on port 8010, full OAuth URL as a clickable href) so there was no truncation and no wrong-account. Signed in as hello@ → success.
- **Two new memory files** (outside the repo): `workspace-default-account.md` (default hello@ for all Workspace calls) and `single-instance-process-protocol.md` (one dev server / workspace-mcp instance at a time; kill strays before starting or re-authing). Both indexed in `MEMORY.md`.

---

## 2026-07-07 — Deliveries reorganized into month folders

Housekeeping only, no app code or data change. Reorganized `docs/deliveries/` so each per-day slide folder now nests under its month.

- **New two-level structure:** `docs/deliveries/<YYYY-MM>/<YYYY-MM-DD>/`. Created `2026-06/` (15 date subfolders: 2026-06-01 … 2026-06-26) and `2026-07/` (3 date subfolders: 2026-07-03, 2026-07-06, 2026-07-07). Only the months already present were added.
- Tracked date folders moved via `git mv`; the untracked `2026-07-07` moved with a plain move.
- **Convention updated** in CLAUDE.md End-of-Session Protocol step 4 + the standing delivery-slide note: slides now go in `docs/deliveries/<YYYY-MM>/<YYYY-MM-DD>/` (create the month folder on the month's first delivery, the date folder on the day's first delivery).

---

## 2026-07-07 — Members bucket in Contacts

Added a new **Members** bucket to Contacts (Community · Members · Donors · Prospects), mirroring the existing segment pattern. App code + schema only. Build passes. **Effort: low** (additive, JSONB-only, zero migration).

- **`member` added to the contact `segment` enum** in four sync points: the Zod enum (`lib/schemas.js`), the `SEGMENTS`/`SEGMENT_OPTS` UI constants (`components/CRMManager.jsx`), the import synonym map `_SEGMENT_MAP`, and the newsletter Send-to-list bucket dropdown.
- Existing contacts default to Community (`nullish→"community"`), so no data migration.
- The bucket flows automatically into the tab row, Add/Edit Bucket selectors, the detail-panel Move-to control, per-bucket counts, and the CSV export button (all map over `SEGMENT_OPTS`). Members get the ⬇ Export CSV button (emailable bucket, unlike Prospects).
- The server send route filters generically by segment (no hardcoded allowlist), so `member` sends work with no route change.
- Notes: the MCP `create_or_update_contact` tool still can't set `segment` (agent-created contacts land in Community); `member` is a manual label, same as the donor bucket.

---

## 2026-07-07 — AI rewrite panel on Outreach text blocks

Added an AI rewrite button to the Outreach Workspace: click a text block to edit it, and a ✨ instruction box lets you tell Claude to rewrite the message in plain English (e.g. "rewrite this as an invitation to our next Sprout N Tell"). App code + one new API route. Build passes; `/api/outreach-rewrite` registered. **Effort: medium.**

- **New route `app/api/outreach-rewrite/route.js`** — takes `{text, instruction, context}`, runs Sprout's Communications voice, returns only the rewritten message. Uses the official `@anthropic-ai/sdk` server-side with `ANTHROPIC_API_KEY` (Max's own Anthropic account, same as the newsletter Polish button — first-party Claude, not a third party).
- **Model: Sonnet 5** (`claude-sonnet-5`), chosen over Haiku/Opus for strong rewrites at reasonable cost/speed. Deliberately stronger than the Polish route's Haiku 4.5. `max_tokens:1200` so outreach messages can run a few short paragraphs.
- **No-fabrication guard** — the model is told to use a bracketed placeholder (`[date]`, `[RSVP link]`) for any detail it doesn't have rather than inventing one; no em dashes, active voice, no invented facts/numbers, gentle CTAs.
- **AI panel in `EditableDoc`** — renders under the editing textarea when a block is open: instruction input + Rewrite button + ↶ Undo. Non-destructive (original preserved; Undo restores the pre-rewrite draft). Enter rewrites; Esc discards the edit.
- **Blur-race fix** — `editWrapRef` + `onEditBlur` guard so clicking into the AI panel doesn't trigger the block's commit-on-blur and close the panel.
- **Live event context** — `OutreachView` now takes `events` and builds an `aiContext` of the next ≤6 upcoming events with real dates/locations, handed to the API so "invite to our next Sprout N Tell" uses the real date.

---

## 2026-07-07 — Hide-sidebar toggle

Added a collapsible sidebar so the nav can be hidden to give the main content full width. App code only (`components/CRMManager.jsx`). Build passes. **Effort: low.**

- **New `sbCollapsed` state** in `CRMManager`, persisted to `localStorage` (`sprout_sb_collapsed`) so the choice survives reloads.
- **« button** in the sidebar header hides the sidebar (slides it off-screen via `transform:translateX(-100%)`); the main content expands to full width.
- **☰ reopen button** appears fixed top-left when the sidebar is hidden.
- Smooth 0.2s slide + margin transition; styled in the Sprout palette (cyan hover). `.sb-brand` restructured to flex to seat the collapse button.

---

## 2026-07-06 — Org buckets: Active | Prospects tabs

Gave organizations a bucket system mirroring contacts, then moved all existing orgs into Prospects and added one-click promote controls. App code (`lib/schemas.js`, `components/CRMManager.jsx`) + one bulk data write via the Supabase MCP. Build passes. **Effort: medium.**

- **New JSONB-only `segment` field on `OrgSchema`** (`"active" | "prospect"`, null → `"active"`) — every existing org auto-lands in Active with zero migration.
- **Orgs page (`OrgsView`):** Active | Prospects tab row with live per-bucket counts, list filtered to the active tab, segment-aware "+ Add to {bucket}" button (defaults new orgs to the current tab), segment-aware empty state.
- **Move controls:** the detail panel got a direct "→ Move to Active" button (toggle, since only 2 buckets); each list row got a one-click "→ Active" / "→ Prospects" promote button before Edit/Del. Both Add and Edit org modals got a Bucket selector.
- **Import:** imported orgs now force `segment:"prospect"` in `prepareImportItem`, matching the IG-scrape pipeline where contact imports already force prospect.
- **Data move:** a single `jsonb_set` UPDATE put all 16 existing orgs into Prospects (verified 16/16).
- **Naming note:** the non-prospect bucket is labeled **Active** — distinct from `relationship_status:"active"` (an org can be Active-bucket but cold-status).

---

## 2026-07-06 — Outreach page → inline-editable Outreach Workspace

Renamed the "Outreach Log" sidebar item to **Outreach** (📣) and rebuilt the whole view into a workspace that surfaces the Outreach Manager virtual-employee's artifacts and makes every displayed doc editable inline. App code + a new API route + a new markdown lib + one new Supabase table. Build passes. **Effort: medium.**

- **New tabbed workspace** (`OutreachView`): Overview / Research Briefs / Sprints / Deliverables / Activity. The first four render the employee's markdown files; Activity keeps the old touchpoint log with search.
- **New server route `app/api/outreach/route.js`** reads the employee's `.md` files (`briefs/`, `sprints/`, `work-log.md`) live. New files dropped in those folders appear automatically. `next.config.mjs` gains `outputFileTracingIncludes` so the files bundle into the Vercel function.
- **New `lib/md.js`** — compact Markdown→HTML renderer (headings, GFM tables, blockquotes, lists, code, links) plus `blocksOf()` (splits a doc into editable blocks with stable raw↔render round-trip) and `parseTableBlock()`/`serializeTable()`/`renderInline()` for cell-level table editing.
- **Inline block editing** (`EditableDoc` + `AutoGrow`): stays in the rendered view — click any paragraph/heading/list/quote and it becomes an editable field in place; click away or Ctrl/Cmd+Enter saves, Esc cancels, empty-and-blur deletes, "＋ Add a section" appends.
- **Excel-style per-cell table editing** (`TableBlock`): every table cell and header is its own click-to-edit box; editing one cell rewrites only that cell (verified byte-stable, formatting preserved, escaped pipes handled).
- **Persistence:** edits save to a new `sprout_outreach_docs` table (id = file-relative path, `content`, `updated_at`; authenticated-only RLS matching the other CRM tables) via new `fetchOutreachDocs`/`saveOutreachDoc`/`resetOutreachDoc` in `lib/services.js`. The `.md` files are the seed; a doc shows its saved override if one exists, else the file. **↺ Reset to file** deletes the override. Vercel's read-only FS is why edits live in the DB, not the files.
- **Committed the previously-untracked source files** (`briefs/Prospect_Outreach_Plan_July2026.md`, `sprints/`) so the Sprints tab and second brief render in production.

---

## 2026-07-06 — Contact list: "Hide nameless" toggle, default ON

Added a filter to the contact list that hides email-only (nameless) contacts, on by default — the inverse of the existing "Needs a name" filter. App code only (`components/CRMManager.jsx`, `ContactsView`). Build passes. **Effort: low.**

- **New `hideNameless` state (`useState(true)`)** — contacts with no first/last name are hidden by default.
- **Filter logic:** `hideNameless && !hasName → false` (hide nameless) alongside the existing `needsName && hasName → false`; wired into the filter `useMemo` deps and the page-reset effect.
- **New "🙈 Hide nameless" toggle button** on the filter bar, styled `btn-blk` when active.
- **Mutually exclusive** with "👤 Needs a name" — clicking either turns the other off (logical opposites).
- **✕ Clear** resets to default (hideNameless on, needsName off) and shows when `!hideNameless`.
- The "filtered" badge intentionally ignores `hideNameless` since hiding nameless is the default state.

---

## 2026-07-03 — Virtual agency: built the Outreach Manager employee (docs only)

Built the third virtual-agency AI employee, the Outreach Manager, mirroring the Communications/Design folder pattern. Docs/scaffolding only; no app code, CRM data, or DB change. **Effort: medium.**

- **Owns:** the top of the relationship pipeline — discovery → Relationship Research Brief (Phase A–G) → tiering → first-touch outreach copy → landed CRM record. Built directly on `CRM Research Protocol.md`.
- **New files** under `virtual-agency/employees/Outreach/`:
  - `system-prompts/outreach-manager-system-prompt_v1.md` — core training doc: the golden no-fabrication rule (HIGH/MEDIUM confidence, Claude can't access IG), the Phase A–G method table, tiering (A/B/C, assigned at end of Phase D), the Instagram pipeline (Stages 1–4, draft-Max-posts), the merge/dedupe discipline (`check_existing` first, never duplicate, never clobber verified data), the `sprout-crm` MCP write-tool stack (never raw SQL), Writing Rules, and scope boundaries vs Communications / CRM Manager / Social.
  - `outreach-manager-jobDescription.md` — role summary, responsibilities, out-of-scope, tools, session protocol.
  - `work-log.md` — seeded with the 2026-07-03 July IG discovery batch (Buzzkill NYC B, Sober Supper Club B, Dance Support NYC C; Peace Action NYS excluded).
  - `briefs/Relationship_Research_Briefs_July2026.md` — the existing brief, `git mv`'d from the virtual-agency root into the employee's `briefs/` folder.
- **Updated `virtual-agency.md`:** roster, the Outreach → Communications / CRM Manager handoff note, build-order status, and Current State.
- **Not yet run live:** the 3 July records are researched + filed but not yet landed in the CRM.

---

## 2026-07-03 — Sprout n Tell email list + Campaign Monitor import (Sheets/Drive only)

Compiled a deduped "Sprout n Tell" email spreadsheet from all three data sources (the interest form + two separate sign-in sheets), split into participants vs. attendees, then added a Campaign Monitor import tab. Google Sheets / Drive work only via the `google-workspace` MCP (as hello@sproutsociety.org); no app code, repo, CRM, or DB change. **Effort: low.**

- **Sources (source noted per row):** (1) *Sprout N Tell - Interest Form (Responses)* — "Showcasing" → Participants, "Attending" → Attendees; (2) *Sprout Society - Check-In (Responses)* — the 5/19 Show n Tell (Vol 1) sign-in; (3) *Sprout Society — Sign-Ins* — the 6/26 kiosk sign-in.
- **Deliverable:** new spreadsheet *Sprout n Tell — Email List (Participants & Attendees)* (`1WlbcQHX56WQe1VMgWz8j1HgGn6JhIeH0pAuHCBkPiRs`). **Master List** tab = 60 unique emails (13 participants + 47 attendees); people on multiple lists show all their sources on one row.
- **Campaign Monitor Import** tab = 52 subscribers, CM-native columns (Email Address / First Name / Last Name / Role / Source). Excluded the 7 rows Max annotated "don't include" plus the junk `jshgdgsh@` address; kept both Nina emails per Max.
- **Search lesson:** the second sign-in sheet only surfaced with `search_drive_files corpora='allDrives'` — run the all-drives search before concluding a sheet doesn't exist.
- **Sheets-write gotcha:** notes beginning with `+` throw a formula parse error under the default `USER_ENTERED`; rephrase or use `value_input_option:"RAW"`.

---

## 2026-06-26 — Sign-in page: "Welcome" landing tab with the night's program

Added a Welcome tab to the event sign-in page that people land on first after signing in, showing the night's lineup with inline link buttons per act. Sign-in HTML only ([public/sprout-sign-in.html](public/sprout-sign-in.html)); no CRM app code, schema, or DB change. **Effort: low.**

- **New "Welcome" tab + `#panel-welcome`** as the first tab on the landing page (`#step3`), before Membership/Host/Donate. The three post-sign-in / skip-link `selectTab(...)` calls now default to `selectTab('welcome')`.
- **Program layout** — "Welcome to Sprout Society" heading + an **Artists** section (Michael NeJame, Tim Smith, Alexandra Galvis, PictureManBob, Jaclyn) and a **Music** section (ClassV, Proactive Panic). Each `.act` row: name left, pill buttons right.
- **Pill button system** — `.pill` (rounded 999px) in four variants: `.pill-venmo` (blue, also used for "Tips"), `.pill-ig` (fuchsia, also used for "Bolo Ties"), `.pill-link` (green, linktr.ee), `.pill-web` (ink, Website).
- **Links filled in** per act: Venmo/Instagram/Website/Links/Tips/Bolo Ties as supplied. "Bolo Ties" = a shared fuchsia button on PictureManBob + Jaclyn → `instagram.com/b.o.l.o.ties`; "Tips" = blue Venmo buttons for the two music acts. All buttons open in a new tab. No remaining placeholders.

---

## 2026-06-24 — Sign-in page: "How did you hear about us?" dropdown + sheet moved to shared drive

Added a referral-source dropdown to the event sign-in kiosk and moved its Google Sheet into the team shared drive. App-adjacent files only (`public/sprout-sign-in.html`, `sign-in-kiosk/apps-script.gs`); no CRM app code, schema, or DB change. **Effort: low.**

- **New "How did you hear about us?" `<select>`** after the email field on [public/sprout-sign-in.html](public/sprout-sign-in.html), styled with the existing `.field` class. Options: A friend, Social media, Flyer, Reddit, Other (no fill-in for Other). Defaults to a disabled "Select one…" placeholder; **optional** (no validation gate).
- **Wired into `signIn()`** — the selected value sends as `heard` in the POST body to the Apps Script.
- **Apps Script updated** ([sign-in-kiosk/apps-script.gs](sign-in-kiosk/apps-script.gs)) — header row now `Timestamp · Name · Email · How heard · Source`; each appended row writes `data.heard` in the 4th column. ⚠️ The live "Sign-ins" tab already has a header row, so the new column header won't auto-insert — add a "How heard" column header to the live sheet manually so old/new rows line up.
- **New Apps Script deployment** — Max created a new deployment (new `/exec` URL); swapped `CONFIG.SCRIPT_URL` in the HTML to the new URL. Going forward, redeploy via **Manage deployments → edit → New version** (keeps the same URL, no HTML change).
- **Moved the [Sprout Society — Sign-Ins sheet](https://docs.google.com/spreadsheets/d/1VokUNOaYOiVzvbKAUoZldNI9pCssaD9F2AeRLd_R4ss/edit)** out of hello@'s My Drive into the **Sprout Society Team** shared drive → **03 Surveys & Forms** (folder `1sJZAT3tG1W3WWAfsYq2tUJ3pZ6N7nWWG`) via the Drive API (moving a file, not a folder, into a shared drive is supported). The bound Apps Script moves with it.
- **Note:** the "unable to open the file" screen Max hit is Google's multi-account routing (hello@ not the browser's default account) — fixed with a `/u/N/` URL or incognito, not a permissions problem.

### Same day — sign-in page UI pass (HTML only)

- **Live sheet realigned via the Sheets API** — a real test row landed misaligned (new script writes `heard` into col D, but the live tab's header still labeled D "Source"). Rewrote the D/E cells: header → `How heard` / `Source`, and shifted old rows' "kiosk" from D to E. The Apps Script only appends rows, so existing-data cleanup had to be a direct edit, not a redeploy.
- **Donation amounts** $10/$25/$50 → $5/$10/$15 (then mooted by the next change).
- **Removed the donation screen** — sign-in now routes straight to the tabbed landing page (Membership tab). Deleted the donation `<section>` + its `goDonate`/`amts`/`customAmt`/`skipDonate` JS. Donating still lives as a tab on the landing page.
- **White logo in the header** — replaced the green dot + "Sprout Society / WELCOME & SIGN IN" text with the email template's hosted white logo (`newsletter-images/brand/sprout-logo-white.png`, 48px tall).
- **"Prefer not to sign in? Click here." skip link** — jumps to the landing page; merged into the existing disclaimer paragraph as a subtle continuation (muted, only "here" underlined), per Max's preference (not a blue button).
- Commits: `aa05ccf`, `84d0983`, `e18de1c`, `a59c679`→`091eb16`→`15c716a`.

---

## 2026-06-23 — One-off "Quick Hit" newsletter: same section editor as the roundup

Rebuilt the one-off Quick Hit template to use the **exact same structured-section editor** as the Monthly Roundup (it was previously a bracket-fill template with none of the section machinery). App code only (`lib/newsletter.js`, `components/CRMManager.jsx`). **Effort: medium.** `npm run build` passes; node render verified.

- **New `QUICK_HIT_SECTIONS` + `buildQuickHit()`** — sections: Heading, Body, Announcements (repeatable), Upcoming event. Every section gets the same controls: text boxes, ✨ Polish, 🖼 image add, drag-to-crop photo, `[label](url)` clickable-link parsing, live preview, focus→scroll sync.
- **Upcoming event** — adjustable crop photo + RSVP/clickable link, rendered via the reused `compactUpcomingRows` (identical to the roundup).
- **Announcements** — new repeatable block between body and upcoming; each has an optional crop photo, title, body (Polish), and a clickable link button. Untouched blank announcements are filtered out so no `[placeholder]` text leaks into the sent email.
- **`buildNewsletter` routes `quick-hit` → `buildQuickHit`**; deleted the dead `QUICK_HIT` raw template + its `RAW_TEMPLATES` entry.
- **Editor generalized** — `isQuick`/`SECTIONS`/`isStructured`/`secByKey`; section-rendering branch + labels switched `isCompact` → `isStructured`. Quick Hit stamps `data-sec="<section key>"` so the field↔preview group is the key itself.
- ⚠️ Old saved Quick Hit drafts (bracket-keyed) open empty since the template is now key-based — no live quick-hit drafts exist, so nothing lost.
- **Follow-up:** added a dedicated **Button label** field (`linkLabel`) to each announcement so the link button text is editable directly (was only changeable via the `[text](url)` markdown trick). Resolves as `linkLabel` → markdown label → "Learn more".
- **Follow-up:** **bullet lists in email copy.** New `richText()` helper — lines starting with `-`, `*`, or `•` become a real email-safe `<ul>`/`<li>` list; everything else keeps the `<br>` behavior; links still work inside bullets. Routed `cval` through it, so bullets work in every copy box across both templates. Opt-in by content (plain copy unchanged).
- **Follow-up:** bullets separated by blank lines now collapse into **one** `<ul>` (a blank line inside a bullet run keeps the list open) instead of a separate single-item list per bullet. (A "dashes still showing" report was a stale dev server, not a code bug — restarted it; node render confirmed the conversion.)
- **Fix (encoding):** repaired mojibake corruption in `lib/newsletter.js` (`Â·`, `â€"` in both footers + editor labels) caused by an earlier `Set-Content -Encoding utf8` round-trip that double-encoded every non-ASCII char. Restored the pristine file via `git checkout` and re-applied all changes through UTF-8-safe edits. **Never rewrite source files with PowerShell `Set-Content`/`Get-Content`** — use `[System.IO.File]::WriteAllText` + `UTF8Encoding($false)` or the editor.
- **Follow-up:** all Quick Hit headers are now editable with defaults (matching the roundup): masthead label ("Sprout Society"), upcoming header ("Next up"), footer brand ("SPROUT SOCIETY"), and a per-announcement header ("Announcement"). Added as `kind:"header"` fields rendered via `tval`.
- **Follow-up:** the whole footer is now editable per-newsletter in **both** templates — Donate button (link + label), Become-a-member button (link + label), Instagram handle, address, and EIN, each with a default. New `footerBtn`/`footerIgParts` helpers + `FOOTER_DEFAULTS`. IG/address/EIN precedence: per-newsletter field → org profile → default. ⚠️ The Monthly Roundup footer now always shows both buttons (previously only when filled).

---

## 2026-06-22 — Editable checklist calendar on the event detail page

Made the event-detail checklist calendar fully editable. App code only (`components/CRMManager.jsx`, inside `EventDetailPage`). **Effort: medium.**

- **Edit name + date** — clicking an item dot opens a popover with an editable name field (commits on blur/Enter), a due-date picker (moves the item), the complete toggle, and a Delete button.
- **Add by clicking a day** — clicking a day cell opens an inline input prefilled with that date; Enter adds. The calendar now always renders, so the first item can be added to an empty checklist.
- **Drag-drop** — item dots are draggable; drop on another day to re-date, or onto the "No due date" section to clear the date. Days outline dashed-cyan while dragging.
- **No-date section** — rows are now inline-editable (name, date, delete, drag handle).
- New helpers `updateChecklistItem`/`deleteChecklistItem`/`addChecklistItem`/`openAdd`/`dropOnDay`; state `editText`/`addDate`/`addText`/`dragId`. All edits persist through the existing `onUpdateEvent` path.
- **Bug fixed same session** — initial version threw `item is not defined` (popover rendered outside `items.map`); moved it inside the map, each dot wrapped in a `position:relative` container.

---

## 2026-06-22 — Event sign-in page → Google Sheet, hosted, with QR code

Built a standalone branded HTML sign-in page that writes each entry into a Google Sheet via an Apps Script web app, hosted it on Vercel, and generated a QR code + printable flyer. New files only — no change to the CRM app code, schemas, or DB. **Effort: medium.**

- **The page** (`public/sprout-sign-in.html`) — 3 steps: name/email sign-in (+ optional client-side "Continue with Google"), a 501(c)(3) suggested-donation step (Givebutter), and a tabbed Get Involved landing page (Membership / Host / Donate). Self-contained, Sprout-branded; a top-of-file `CONFIG` block holds the script URL + Givebutter/form links.
- **The sink** (`sign-in-kiosk/apps-script.gs`) — a Google Apps Script web app bound to the Sheet; `doPost` appends `Timestamp · Name · Email · Source`, creates the `Sign-ins` tab on demand, and serializes concurrent submits with `LockService`. The page POSTs JSON `no-cors` with `text/plain` to dodge the CORS preflight.
- **Hosting** — moved the HTML into `public/` so it deploys at `https://sprout-crm-tool-next-js.vercel.app/sprout-sign-in.html`. Static files bypass the AuthGate login wall, so the public reaches it without signing in (verified live).
- **QR + flyer** — `sign-in-kiosk/sign-in-qr.png` (encodes the live URL) + `sign-in-kiosk/sign-in-flyer.html` (letter-size "Scan to sign in" sheet embedding the QR).
- **Mid-build tweaks** — donation amount selection now advances into the landing page (no popup) carrying the amount into the Donate button; removed the "Done — sign in someone new" button (self-service, not a shared kiosk).
- **Verified** — a real test sign-in landed in the Sheet. Apps Script gotchas resolved: multi-account "unable to open the file", and the first deploy's domain-login redirect (fixed by setting Who-has-access = Anyone).
- **Open** — wire "Continue with Google" (OAuth client ID), and optionally also pipe sign-ins into `sprout_contacts`.

---

## 2026-06-22 — Copy May 19 event checklist onto June 26 Sprout n Tell

Copied the 18-item planning checklist from the May 19 **Show n Tell** (`evt_mordmhe4e6nj`) onto the June 26 **Sprout n Tell** (`evt_mpn2a3rtn29n`). Data-only — one `execute_sql` UPDATE on `sprout_events` via the Supabase MCP; no app code or repo change. **Effort: low.**

- **Before** — June 26 had 2 checklist items (Confirm Musicians, Confirm Artists); May 19 had 18, all completed.
- **Transform** — appended all 18 to June 26 with: new collision-safe ids (`md5(orig||'_jun26')`), `completed:false` (reset for the new event), and due dates shifted **+38 days** (the May 19→June 26 gap) so lead-times stay meaningful.
- **Result** — 20 items total (original 2 preserved via `coalesce(...) || new_items`), verified with `jsonb_array_length`.
- **Notes** — checklist is JSONB-only (`data->checklist`), no SQL column/Zod gate; no MCP event-write tool exists so raw SQL is the path; conceptual overlap with the existing Confirm-Musicians/Artists items left in place for Max to prune in-app.

---

## 2026-06-20 — Discord server structure for the Sprout community

Stood up the Sprout Society Discord server scaffolding via the `discord` MCP. Discord config only — no app code, CRM data, or repo change. **Effort: low.**

- **Goal** — serve the community from 0 members without overwhelming people: member-only networking/promotion, official announcements, and an events channel. Launched lean (empty channels read as a dead server; split later as activity grows).
- **Created** (guild "Sprout Society") — 3 categories: `START HERE`, `COMMUNITY`, `MEMBERS`; 7 text channels with topics: `welcome`, `announcements`, `events`, `introductions`, `members-lounge`, `networking`, `promote`. The pre-existing `#general` stays in COMMUNITY.
- **Member gate (decided)** — reaction/verify gate: agree to rules → `Verified` role; `Member` is a separate role for paying members, used to unlock the MEMBERS category.
- **MCP limits hit** — the bot needed **Manage Channels** added to its role before any create succeeded (recommended scoped perms, not Administrator). `discord_create_text_channel` has no category param and the MCP exposes no role/permission tools, so the rest is manual in Discord: drag channels into categories, create the two roles, hide MEMBERS from `@everyone`, lock `#announcements`/`#events` to staff-post-only, wire the ✅ verify in `#welcome`.
- **Also** — bot renamed to "Russell Sprout"; exposed bot token still pending a reset.

---

## 2026-06-19 — Newsletter preview: fix typing-scrolls-to-top + per-item field sync + same mechanism in Quick Hit

Fixed the newsletter editor's live preview jumping to the top on every keystroke, made the focus→scroll target individual repeat-event cards (not just the section), and ported the whole field↔preview sync mechanism to the Quick Hit one-off template. App code only (`components/CRMManager.jsx`, `lib/newsletter.js`; `npm run build` passes). **Effort: diagnose medium / fix low.**

- **Bug: preview scrolled to top on every keystroke.** Each keystroke rebuilt the preview HTML and swapped the iframe's `srcDoc`, forcing a full document reload that reset scroll to 0; the restore logic flickered to the top and landed short before layout settled. **Fix:** the iframe now loads a static shell once (`srcDoc` never changes → window/document persist) and each update swaps only the inner DOM (`documentElement.innerHTML`), so the scroll position is preserved naturally — no reload, no reset, no restore guesswork. Also avoids re-fetching every image per keystroke. The reverse-sync click handlers are re-wired after each swap (innerHTML drops listeners).
- **Per-item scroll for repeat sections.** Upcoming/Past events shared one `data-sec` marker, so focusing any event field scrolled to the first card. Each rendered card now carries `data-sec-item="upcoming-<i>"` / `past-<i>` (`lib/newsletter.js`), and `focusScroll(key, idx)` targets the specific card, falling back to the section marker.
- **Same mechanism in the Quick Hit template.** Quick Hit is bracket-based (no structured sections), so it had no sync wiring. Added inert `data-sec` markers (`qh-headline`, `qh-recap`, `qh-nextup`, `qh-cta`) to its blocks, a keyword resolver (`qhGroupForKey`) mapping each bracket placeholder to its block, and template-aware `groupForKey` / `firstKeyForGroup` helpers so `focusScroll` + reverse click-to-jump work for either template. Wired `onFocus` + `data-fkey` onto the Quick Hit fields.

---

## 2026-06-17 — Login wall (Supabase Auth, invite-only) + authenticated-only RLS — full lockdown

Closed the previously-public CRM. App code + two DB migrations + dashboard config (`npm run build` passes). The app now requires login, and the database is readable only by logged-in users — verified that an anonymous request returns 0 rows.

- **Why** — the app had no auth at all (public at `/`), so a Supabase *invite* couldn't grant access (it connected to nothing), and the public link failed for the teammate (wrong invite redirect URL). Chose invite-only access + full lockdown.
- **`components/AuthGate.jsx` (new)** — wraps `CRMManager`. Email/password sign-in, a forced set-password screen for invite/reset links (`detectSessionInUrl` → `updateUser`), and forgot-password. Self-contained inline Sprout styling; dark inputs with white text that survives browser autofill (`.ag-input:-webkit-autofill` box-shadow trick).
- **`lib/supabase.js`** — explicit `persistSession` / `autoRefreshToken` / `detectSessionInUrl`.
- **`lib/services.js` + sidebar** — `signOut()` export + a **⎋ Sign out** button in the sidebar footer.
- **`app/api/send/route.js`** — recipient lookup now uses `SUPABASE_SERVICE_ROLE_KEY` server-side (falls back to anon) so list-sends keep working after anon is locked out.
- **Migration `sprout_crm_authenticated_read_write`** — added `authenticated_all` (`for all to authenticated using true / with check true`) to the 5 CRM tables only (contacts/orgs/events/newsletters/profile). Existing anon policies left in place for now. `sprout_grants` and other shared grant-tool policies untouched.
- **RLS visibility gotcha** — logging in switched the browser to the `authenticated` role; the old anon-only policies stopped applying, so the app briefly showed 0 contacts/orgs (events/profile use `public`-role policies, so they stayed visible). No data lost (verified 3,747 contacts intact via service-role count); the Phase 1 migration restored visibility.
- **Migration `sprout_crm_lockdown_drop_anon` (Phase 2)** — dropped the `anon_all` (and `sprout_profile`'s `"Allow all"`) policies on all 5 CRM tables, leaving only `authenticated_all`. Verified `set local role anon; select count(*) from sprout_contacts` → 0. Reversible by recreating the anon policies.
- **Vercel** — turned OFF Deployment Protection ("Vercel Authentication") so the public reaches the app's login instead of a Vercel SSO wall; added `SUPABASE_SERVICE_ROLE_KEY` (Production) for the send route's recipient lookup.
- **Supabase Auth config** — Site URL was `http://localhost:3000` (why the first invite failed); set to the prod URL + added prod/localhost Redirect URLs. Public sign-up disabled (invite-only).
- **Follow-ups:** redeploy Vercel so the send route picks up the service-role key (else "Send to list" resolves 0 recipients); resend any invite generated before the Site URL fix (old links are dead).

---

## 2026-06-17 — Quick Hit one-off matched to the Monthly Roundup look

Rebuilt the "Quick Hit" single-focus template's chrome so it matches the Monthly Roundup (compact) exactly in format and coloring. App code only (`lib/newsletter.js`; `npm run build` passes).

- **Masthead** — replaced the black header bar + white logo with the roundup's white masthead: black-heart logo left, "Sprout Society / [MONTH YEAR]" label right, acid-green (`#C6C902`) 3px rule beneath. `[MONTH YEAR]` auto-fills from the issue month (same as the roundup).
- **Card** — same `#F7F7F6` page with `40px 12px` padding wrapping one white `max-width:600px` card (`border-radius:8px; overflow:hidden`), so the black footer corners clip rounded.
- **Typography/colors** — headline 22px/900 `#030000`, recap 16px/1.6 `#3a3a38` (was a 24px h1 + `#4B5563`), matching the roundup intro block.
- **"Next up" box** — gained the cyan left accent bar (`#73C4D6`) + card shadow, mirroring the roundup announcement block; kept the fuchsia "NEXT UP" eyebrow.
- **CTA + footer** — aligned padding and color tokens to the roundup.
- **Footer Instagram** — changed `@sproutsociety` → `@sproutsocietyorg` (link + label). Note: this template's footer IG is hardcoded; the roundup pulls IG from the org profile.

---

## 2026-06-10 — First Campaign Monitor send: export June HTML + Campaign Monitor unsubscribe tag

Shipped the June "Sprout Monthly" newsletter through Campaign Monitor (the first real send off the new ESP) and made the footer unsubscribe compliant with CM.

- **Exported the baked June roundup HTML from the DB** (`sprout_newsletters` record `nl_may_2026_roundup`, subject "Sprout Monthly: June 2026") to a new folder: `virtual-agency/employees/Communications/deliverables/june-2026-monthly-roundup.html`. The app bakes HTML into JSONB on save, so there was no file before.
- **Footer unsubscribe → Campaign Monitor tag (`lib/newsletter.js`).** Replaced the `mailto:hello@sproutsociety.org?subject=Unsubscribe` anchor with `<unsubscribe><span style="…">Unsubscribe</span></unsubscribe>` in both active templates (compact `buildCompact()` footer + `QUICK_HIT` footer). CM turns this into the real one-click unsubscribe and stops appending its duplicate auto-link. The inner span preserves grey/underline styling. **Caveat:** the tag only works when sending through Campaign Monitor — it renders as literal text in the in-app Gmail send path. `npm run build` passes.
- **CM campaign setup (advice, no code):** subject `🌱 Sprout Monthly - June 2026` (one emoji, sprout not carrot, front-loaded); preview text "Inside: our first Sprout 'N' Tell, weekly Co-Working, and a June lineup."; no name personalization this send (~2,200 contacts have no first name → fallback would hit thousands).
- **Recipients:** Sprout-Community (1,190) + Sprout-Donors (2,076) = 3,266 unique; Prospects (~348) left off this send. Tested live — unsubscribe + all links work.

---

## 2026-06-10 — Campaign Monitor: connect audience via UI + in-app per-bucket CSV export

Connected the CRM newsletter audience to Campaign Monitor. The API key path is blocked (the login is a client-level user, not the account administrator — Danielle is checking who the admin is), so we used CM's UI instead of the API for now.

- **Decision:** stay with CM, send via the UI. CM holds the 877-person suppression list (opt-outs/bounces) + deliverability — the can't-DIY value. CRM owns the deduped master audience + the `buildCompact()` HTML builder.
- **List structure:** 2 CM lists — **Sprout Community** + **Sprout Donors** (prospects excluded). No name/no-name split — handled by a template personalization fallback. CRM segments are mutually exclusive, so the lists don't overlap; a send selects both and CM dedupes.
- **New feature (`components/CRMManager.jsx`):** `exportSegmentCSV` + a `⬇ Export {Community|Donors} CSV` button on the Contacts filter bar (hidden on Prospects). Exports the full current bucket regardless of active filters, deduped by lowercased email, columns Email / First Name / Last Name, client-side Blob download `sprout-{segment}.csv`. Additive, read-only, no schema change. `npm run build` passes. Commit `ac62394`.
- **Result:** imported both CSVs into CM → Sprout-Community 1,190 active (~10 suppressed), Sprout-Donors 2,076 active (~100 suppressed). Total reachable ≈ 3,266. The active-count gap vs. the export (1,200 / 2,176 unique) is the suppression list working as intended.

---

## 2026-06-09 — Conversation: Discord bot rename + newsletter passphrase location (no code change)

Pure Q&A + dev-server start. No code, data, or config change.

- **Rename the Discord bot** — Developer Portal action, not a codebase change. Bot username: portal → "Russel Sprout" → Bot → Username. Application name: General Information → Name. Per-server display: right-click bot → Edit Server Profile → Nickname. Renaming the username does not reset `DISCORD_TOKEN`.
- **Newsletter send passphrase** = `NEWSLETTER_SEND_SECRET`, set independently in `.env.local` (localhost dev) and Vercel (live). `app/api/send/route.js` validates against `process.env.NEWSLETTER_SEND_SECRET` of the running environment, so the two having drifted apart (`russ…` local vs `sk_…` Vercel) is harmless — the live app only checks the Vercel value. The `sk_…` Vercel value is the real working passphrase for the deployed site.
- **Started dev server** at http://localhost:3000 (cleared port 3000 first).

---

## 2026-06-09 — Newsletter editor: field ↔ preview sync (focus a field → preview scrolls to that block)

App code (`lib/newsletter.js` + `components/CRMManager.jsx`). Effort: medium. `npm run build` passes. Committed + pushed.

- **The ask:** line up the editor text boxes with the block being edited in the live preview. Literal per-pixel pinning isn't feasible (fields and rendered blocks have different heights; in the old shared-page-scroll layout the same section sat at different Y in each column). Shipped focus → scroll instead.
- **Block tagging** — every section block in `buildCompact()` carries `data-sec="<group>"` (11 groups, 17 tagged `<td>`s). Inert in email clients (unknown attributes ignored), so the sent newsletter is unchanged.
- **Forward sync** — each section field has `onFocus` → `focusScroll(key)`, which maps the field key to its block group (`SEC_GROUP`), scrolls the preview iframe to `[data-sec=…]`, and flashes a fuchsia outline (~1.4s). Fields carry `data-fkey` for reverse lookup.
- **Reverse sync** — clicking a block in the preview scrolls the editor to that section's first field (`GROUP_FIRST`) and focuses it; real links/buttons inside a block are left alone.
- **Sticky preview** — the preview is now `position:sticky; top:12` with fixed `height:calc(100vh - 96px)` and internal scroll, so it can scroll to a block without pushing the focused field off-screen. Grid `alignItems` changed `start`→`stretch` so the right column gets full height and the panel stays pinned through the whole form. A `previewScroll` ref restores the iframe's scroll across the per-keystroke `srcDoc` reloads.
- **Bug fixed same session:** preview rendered narrow/compact with a horizontal scrollbar — `alignSelf:"flex-start"` on the card was collapsing it to content width (in a column flex container `alignSelf` is the horizontal axis), reflowing the email to its phone layout. Removed it; card fills the column width again.
- **Trade-off:** preview changed from "auto-grows to full content height, page scrolls" to a pinned internally-scrolling panel. Offered a toggle between "follow my edits" and "full-length" modes if wanted later.

---

## 2026-06-09 — Newsletter mobile-readability pass: removed dead "See more events" button, trimmed side padding, 16px body copy

App code only (`lib/newsletter.js`). Effort: low. `npm run build` passes after every change. Committed + pushed.

- **Removed the "See more events" button** from the compact Monthly Roundup. It used an in-page `href="#events"` anchor that works in the rendered preview but not in email — Gmail/Outlook/Apple Mail strip `id` attributes, so the anchor had nothing to scroll to. Not a bug; a documented email-anchor limitation with no CSS/HTML fix. Deleted the render IIFE from `buildCompact()` and the `seeMoreLabel`/`seeMoreLink` fields from `COMPACT_SECTIONS`; left the `<tr id="events">` anchor (harmless). Existing drafts with a saved `seeMoreLink` ignore it (no migration).
- **Trimmed compact template side padding** to fix text looking squished on mobile (padding stacked ~78px deep on the testimonial block): outer content cells 28→18px L/R, colored blocks (membership/marketing/scholarship/spotlight) 22–24→18px, testimonial pop-out 28→20px, footer 28→20px.
- **Body copy bumped 15→16px** (professional newsletter standard) in the compact (intro, featured recap, announcement/co-working body + highlight, spotlight blurb 14→16, testimonial 15→16) and in the Quick Hit template (intro recap 15→16). Labels, eyebrows, event-card names, bold callouts, and the 17px membership/marketing copy left as-is.
- ⚠️ The May draft's stored HTML is now older than these edits — open the draft and Save once to rebake before sending.

---

## 2026-06-09 — Quick Hit newsletter: branded header/footer, stacked + centered footer buttons, dark-mode meta tags

App code only (`lib/newsletter.js`). Effort: low. `npm run build` passes. Committed + pushed.

- **Quick Hit (single-topic) header + footer now match the Monthly Roundup compact:** header is a black bar with the white logo on the left; footer is the black branded footer (brand line, `Brooklyn, NY · @sproutsociety`, Donate + Become-a-member buttons, mailto unsubscribe + address + EIN, white logo on the right). Removed the dead `[WEBSITE]`/Mailchimp `*|UNSUB|*` merge tags.
- Donate/membership URLs hardcoded in Quick Hit (it's a bracket template with no link fields): `givebutter.com/sproutspacedonors` (donate, slug pulled live via Givebutter MCP) + `givebutter.com/sproutmembership` (member).
- **Footer buttons stacked top/bottom for mobile** in BOTH templates (Quick Hit + compact roundup) — previously side by side. The compact footer IIFE now renders each `parseBtn` cell as its own `<tr>` with a 10px spacer.
- **Button labels centered** in both templates: `<td width="220">` + anchor `display:block; text-align:center` → uniform 220px buttons with centered text.
- **Dark-mode accommodation:** added `<meta name="color-scheme">` + `<meta name="supported-color-schemes">` + a `:root` color-scheme hint to both templates' `<head>` (and `x-apple-disable-message-reformatting` to Quick Hit). Stops Apple Mail's forced dark-mode color inversion. Caveat: Gmail/Outlook ignore these and may still invert.

---

## 2026-06-09 — Decision: migrate newsletter email channel from Givebutter to Campaign Monitor (planning only)

No code, data, or config change — conversation/planning session. Blocked on Campaign Monitor account reactivation.

- **Driver:** Givebutter Engage is template-only and won't accept raw HTML, so the custom Sprout newsletter template can't be used there. Campaign Monitor accepts full HTML import, so `buildCompact()` output renders as designed. Givebutter stays as the donation platform; only the email channel moves.
- **Second driver:** post-import the CRM is ~3,750 contacts; the current Gmail-BCC `app/api/send` path (45/batch, 2,000/day Workspace cap, no real unsubscribe) won't scale — a real ESP was needed regardless.
- **Decided:** full API send (in-app Send card flow unchanged, engine swaps Gmail → Campaign Monitor). Deliverability concern dropped — most of the 3,600 already donated/attended, and the 20 "Email Lists (Campaign Monitor)" CSVs came from the existing Campaign Monitor account (already-consented subscribers).
- **To build when account is reactivated + Max provides API key + Client ID:** (a) CRM → Campaign Monitor contact sync by bucket (Community/Donors/Prospects), matched on email; (b) rewrite `app/api/send` to create a campaign from the built HTML and trigger send via Campaign Monitor's API. Point footer unsubscribe at Campaign Monitor's merge tag instead of `mailto:`.
- **First check when live:** whether the old subscriber lists still exist in the reactivated account (would make sync a reconcile, not a full push).

---

## 2026-06-09 — Bulk email-list import (3,609 contacts) + 1,000-row fetch fix + paginated/sorted contact list

Data write (3,609 contacts) + app code (`lib/services.js`, `components/CRMManager.jsx`). Effort: high. `npm run build` passes.

- **Import:** loaded a ~3,500-row historical email dump from two Drive folders (Funraise donor transactions + 20 Campaign Monitor `Name,Email` lists). Bucketed by file title — donor-titled → **Donor**, real events → **Community** (`attendee`), subscriber/partner lists → **Prospect**. Dedupe precedence Donor > Community > Prospect; cross-file name backfill + conservative email-based name guessing; filtered staff (`@sproutsociety.org`), bot/test/junk, and blank rows. Funraise gift amount/date carried into `financial_relationship`. Result: **3,609 net-new** (donor 2,151 / community 1,110 / prospect 348), 46 already-in-CRM left untouched.
- **Write path:** throwaway service-role script with collision-safe id generation (seeded with all 138 existing ids so no record could be overwritten), real Zod `validateContact` (0/3,609 failures), whole batch tagged `email_list_import_2026_06_09` for filtering/undo, upserted in 500-row batches. Existing 12 Community-contacts-also-on-a-donor-list left un-upgraded per request. Throwaway scripts deleted after.
- **Fix — 1,000-row read cap:** the app showed only 1,000 contacts because `fetchContacts` did a single `.select()` and Supabase/PostgREST caps a request at 1,000 rows. Now pages through in 1,000-row chunks (`.order("id").range(...)`) until exhausted.
- **Contact list for scale (`ContactsView`):** added pagination (50/page default; 20/50/100/250; Prev·Page X of Y·Next), a Sort dropdown (Name A–Z default + Newest / Health / Most-given-on-donor-tab), "Showing X–Y of N" with a per-page selector, and a **👤 Needs a name** toggle that filters to email-only contacts (verified all 2,211 nameless rows carry a valid email). Existing search/type/status filters unchanged.

---

## 2026-06-08 — Newsletter: fix "prompt() is not supported" crash on Save version

App code only (`components/CRMManager.jsx`). Effort: diagnose low / fix low. `npm run build` passes.

- **Bug:** clicking **📌 Save version** in the newsletter editor threw a Next.js runtime error `prompt() is not supported` (call stack `saveVersion` → `CRMManager.jsx:2472`). The Next.js 16 dev runtime blocks native `window.prompt()`/`window.confirm()`/`alert()`.
- **Root cause:** `saveVersion` used `window.prompt(...)` to name the version, and `restoreVersion` used `window.confirm(...)` — both unsupported in this runtime.
- **Fix:** replaced both native dialogs with in-app modals using the existing `Modal`/`ConfirmModal` primitives. **Save version** now opens a small name modal (defaults to "Version N", Enter or button to confirm, `commitVersion` does the snapshot). **Restore** now routes through `ConfirmModal` (title "Restore version", non-danger). Behavior is otherwise identical.

---

## 2026-06-08 — Newsletter: footer Donate + Become-a-member buttons, editable membership link, new Scholarship block

App code only (`lib/newsletter.js`). Effort: low. `npm run build` passes.

- **Footer Donate button** — new `donateLink` field; renders a fuchsia `#E10098` button in the footer (between the brand line and Unsubscribe) only when filled. Bare URL → "Donate →", or `[label](URL)` via `parseBtn()`.
- **Footer Become-a-member button** — new `memberLink` field beside Donate; cyan `#2a8ca0` button with a spacer cell between the two. Either renders alone if only one is set.
- **Editable membership-block link** — the Membership CTA button's URL was hardcoded to `https://givebutter.com/sproutmembership`. Added a `membershipLink` field that defaults to that same URL when blank (no change for existing drafts), overridable by typing a new URL.
- **New Scholarship block** — acid-green `#C6C902` block with the banana `#FAD100` left bar, inserted between Marketing and Community Spotlight, rendered only when its message is filled. Dark ink `#030000` text for contrast + black button with banana label. Fields: `scholarship` (message + Polish), `scholarshipBtn` (button label, default "Learn more"), `scholarshipLink` (button URL).

---

## 2026-06-08 — Newsletter: "See more events" button auto-scrolls again (was a hardcoded Luma link)

App code only (`lib/newsletter.js`). Effort: diagnose low / fix low. `npm run build` passes.

- **Bug:** the featured "See more events" button always linked out to `https://luma.com/sproutsociety` in a new tab, even with the link field empty. It used to auto-scroll down to the Upcoming events section.
- **Root cause:** the `seeMoreLink` field's render used `tval(v.seeMoreLink, "https://luma.com/sproutsociety")`; `tval` returns its fallback when the field is blank, so an empty field still produced the Luma URL + `target="_blank"`. The May draft's stored `seeMoreLink` is `null` (verified via Supabase) — the URL was purely the fallback default.
- **Fix:** button now defaults to `href="#events"` (scrolls to the existing `#events` row at the Upcoming section, no `target`); if a URL is typed into the field, it links out to that URL in a new tab. Relabeled the editor field/placeholder to "(blank = scroll to Upcoming)".
- Email caveat unchanged: Gmail/Outlook strip `id` anchors, so the in-email scroll may not fire there — the typed-URL fallback covers that case if ever needed.

---

## 2026-06-08 — Comms: wire the Foundational Language deck into all rewrites (Polish + agent)

App route + virtual-agency docs (`app/api/polish/route.js`, `virtual-agency/employees/Communications/`). Effort: medium. `npm run build` passes.

- Distilled Sprout's new **Foundational Language** deck (`Sprout Society - Foundational Language.pdf`, in the Comms folder) into a clean, version-controlled reference: **`virtual-agency/employees/Communications/foundational-language.md`** — canonical mission/vision, the loneliness-epidemic problem framing, the four offerings, the Russell "Sprouts" Efros founding story, the verified impact numbers (5,000+ served, 50+ programs, $1.7M raised, $120K to 32 artists via the Sprout Fund), and the three "Give" CTAs. This is the single source of truth for what Sprout says about itself.
- **✨ Polish button now recognizes it:** extended the `SYSTEM` prompt in [app/api/polish/route.js](app/api/polish/route.js) with a foundational-language block (mission line + throughline, the four offerings, a verified-stats whitelist with "if a number isn't here, don't state it", the CTAs, vocabulary cues). Every newsletter Polish rewrite now stays on-message and can't invent stats.
- **Comms agent now references it:** added a "Foundational Language (read this first)" section to [communications-manager-system-prompt_v1.md](virtual-agency/employees/Communications/system-prompts/communications-manager-system-prompt_v1.md) and two rows in its Newsletter Tooling table pointing at the `.md` + `.pdf`.
- **Em-dash call:** the deck uses em dashes throughout; Max's rule + both prompts forbid them. Kept the ban — both surfaces take the deck's language and facts, not its punctuation. Placeholder slides (leadership/board names, "What's next" XXX columns) left out as unfilled.
- ⚠️ The Polish route carries a *condensed copy* of the foundational block. When the deck / `.md` changes, re-sync that block in `route.js` (a comment marks it).

---

## 2026-06-08 — Newsletter: version history (Save version + restore/delete)

App code + schema (`components/CRMManager.jsx`, `lib/schemas.js`). Effort: medium. `npm run build` passes.

- Added a **`📌 Save version`** button to the newsletter editor's action bar (next to 💾 Save draft). It prompts for an optional name (default "Version N") and commits a point-in-time snapshot of the editable content (`subject`, `month`, `template`, deep-cloned `field_values`, `spotlight_contact_id`, `recap_limit`, `upcoming_limit`, and the baked `html`) with a `savedAt` timestamp + `label`, then persists via the existing `onSaveStay`/`makeRecord` path (stays in the editor).
- Added a **"Version history" card** in the left form column under Details: lists saved versions newest-first with name + localized timestamp, each with **↩ Restore** (loads the snapshot back into the editor behind a confirm; history is kept) and **🗑** (delete that version). Empty state when none saved.
- New **`versions: z.array(z.any()).default([])`** field on `NewsletterSchema` — JSONB-only, defaults to `[]`, rides the existing save path, survives reloads, no migration needed.
- Design: a version is created **only** by the explicit button (Save draft / auto-save / send do not), keeping the history meaningful. Restore loads into the editor and does not auto-overwrite the DB. Deep-clone on save + restore so snapshots and the live draft never share `field_values` references.

---

## 2026-06-06 — Contacts: new "Showcase" relationship type

App code + MCP + docs (`components/CRMManager.jsx`, `lib/schemas.js`, `mcp/server.js`, `docs/CRM-db-schema.md`). Effort: low. `npm run build` passes.

- Added a new community contact type **`showcase`** ("Showcase") for people who have performed or displayed at Sprout Society.
- Updated all four schemas-sync points per the invariant: `REL_TYPES` in `CRMManager.jsx`, the Zod `relationship_types` enum in `lib/schemas.js`, both MCP inputSchemas in `mcp/server.js` (`search_contacts` filter + `create_or_update_contact` merge), and the enum row in `docs/CRM-db-schema.md`. Placed after `attendee`, before `sprout_society`.
- People-only: not added to the org high-signal `tags` mirror (Showcase describes individuals who performed/displayed, not orgs).
- Flows automatically into the Add/Edit modals, detail panel, contact + org list chips, and the type filter, since those map over `REL_TYPES`.
- ⚠️ Reload the VS Code window so the running MCP server picks up the new enum value.

---

## 2026-06-06 — Newsletter: proofread May draft + editable titles/subheaders + generic Announcement section

App code (`lib/newsletter.js`, `components/CRMManager.jsx`) + DB content edits to the May draft (`nl_may_2026_roundup`). Effort: low → medium. `npm run build` passes.

- **Proofread the May newsletter.** Pulled `field_values` and read every field. Fixed the intro broken sentence ("...into our space**.** launched..." → comma), the spotlight blurb ("instagram"→"Instagram", "Soundcloud"→"SoundCloud", missing final period), and trimmed cosmetic trailing spaces. Per Max: standardized the event name to **"Sprout 'N' Tell"** everywhere, left the testimonial punctuation alone, kept "Last month" in the featured recap (correct — Vol. 1 ran in May, the issue ships in June). Applied via targeted `jsonb_set` on `data->field_values`.
- **All static titles/subheaders → editable fields.** New `kind:"header"` field type in `COMPACT_SECTIONS` + a `tval(v, fallback)` helper in `lib/newsletter.js`. Unlike `cval` (muted `[placeholder]` when blank), `tval` falls back to the hardcoded default, so any draft that never sets these renders identically to before — no data migration, no placeholder leak. New fields: `mastheadLabel`, `featuredEyebrow`, `seeMoreLabel`, `spotlightEyebrow`, `membershipBtn`, `upcomingTitle`, `pastTitle`, `footerBrand`. Editor renders `header` fields as a one-line input whose placeholder is the current default (new `header` branch in `NewsletterEditor`). Left the masthead month label (already in Details) and the dynamic Follow @handle button (from the org profile) alone.
- **Coworking block → generic Announcement section.** "It won't always be coworking." Relabeled the fields ("Coworking — …" → "Announcement — eyebrow/title/body/highlight"), made the yellow highlight chip label editable (`coworkingChip`, default "Sprout-by-Day"), and made the whole highlight line render only when `coworkingThurs` is filled. Changed the generic defaults (eyebrow → "Announcement", title → blank) so a future non-coworking issue won't show stale wording, and wrote the May draft's `coworkingEyebrow`/`coworkingTitle` explicitly so this issue is visually unchanged. Kept the existing `coworking*` keys (no rename) to avoid migrating saved data. This also subsumes the earlier fix of the hardcoded "Coworking, Tuesdays & Thursdays" heading — that line is now the editable `coworkingTitle`.
- **⚠️ Stale baked HTML:** the May edits went straight to `field_values` in the DB, so the draft's baked `html` is stale. Open the draft in the editor and Save draft once to rebake before sending; the live preview already shows the corrected copy on open.

---

## 2026-06-06 — Newsletter: featured-event announcement box + cyan hyperlinks

App code only (`lib/newsletter.js`). Effort: low. `npm run build` passes.

- **Featured announcement box.** New optional field `featuredAnnounce` in `COMPACT_SECTIONS` (textarea + ✨ Polish, "Featured event — announcement (optional)"), placed after `featuredRecap`. New render block in `buildCompact()` between the recap and the "See more events" button: a grey `#ECECEA` box with bold fuchsia `#E10098` text. Renders only when filled, so a featured event without an announcement gets no empty grey box.
- **Hyperlink color → cyan.** Confirmed markdown links already work in any fill-in box via `linkify()` (`[label](https://url)`, no space between `]` and `(`, http(s) only) — no separate link box needed. Parameterized `linkify(html, color)` and `cval(v, t, linkColor)`, then set the global default to cyan so every inline link is uniform.
- Used a deeper cyan `#2a8ca0` rather than the light brand cyan `#73C4D6`: the light cyan as link text is too low-contrast on white/grey backgrounds; `#2a8ca0` is a darker shade of the same hue that stays legible.

---

## 2026-06-06 — Newsletter: testimonial / quote pop-out in the Community Spotlight

App code only (`lib/newsletter.js`). Effort: low. `npm run build` passes.

- Max wanted a testimonial box for the newsletter that "pops out" — an acid-green block inside the Community Spotlight with a shadow and big quotation marks capping it like a testimonial.
- **New field** `spotlightTestimonial` in `COMPACT_SECTIONS` (textarea + ✨ Polish) — auto-renders as an editor field since the editor maps over `COMPACT_SECTIONS`. Labeled "Community spotlight — testimonial / quote."
- **New render block** in `buildCompact()`, inside the spotlight card below the blurb and above the IG/Website buttons: acid-green `#C6C902` block, rounded corners, shadow `0 6px 18px rgba(0,0,0,0.22)`. **Renders only when the field is filled** so a spotlight without a quote doesn't get an empty green box.
- Iterated the quote-mark styling live with Max: bumped the marks to **46px banana `#FAD100`**, and placed them **inline** — the opening `"` sits right before the first word and the closing `"` right after the last word (instead of floating on their own rows), each dropped via negative `vertical-align` to cap the italic quote text.

---

## 2026-06-05 — Newsletter: unify upcoming-event date chips to cyan

One-line template tweak (`lib/newsletter.js`). Effort: low. `npm run build` passes.

- Max noticed two side-by-side upcoming-event cards showed different date-chip colors (left acid-green, right cyan). They weren't hand-set — `EVT_PILLS` alternated `#C6C902` / `#73C4D6` by card position for "visual rhythm." In a 2-up row that reads as two different *kinds* of thing rather than both being upcoming events.
- Set both `EVT_PILLS` entries to cyan `#73C4D6`, so every upcoming-event date chip is consistent and ties to the coworking accent. Rotation removed.

---

## 2026-06-05 — Newsletter data-loss fix + save-path hardening

App code only (`components/CRMManager.jsx`, `lib/services.js`). Effort: diagnose high / fix low. `npm run build` passes. Commits `630cf7b` + `cd30eba` pushed to `main`.

**The scare:** On the deployed app, the Marketing block text + link showed as placeholders and photos were gone. Investigation showed git was clean/pushed and the database record (`nl_may_2026_roundup`) was fully intact — the editor was displaying a **stale draft restored from the browser's `localStorage`** (`sprout_nl_editor_v1`), an older snapshot from before the marketing/photos were added. Clearing local storage by hand didn't stick because the running app rewrites the snapshot on every state change.

- **Fix 1 (`630cf7b`) — necessary.** The restore `useEffect` in `NewsletterView` loaded the local snapshot verbatim and never consulted the database. It now **prefers the authoritative DB record** for any already-saved draft (waits for the newsletters list to load, then matches by id); only a never-saved new draft falls back to the local snapshot. A stale cache can no longer override saved content.
- **Fix 2 (`cd30eba`) — hardening.** Added a single-record `saveNewsletter(n)` to `services.js` that **validates one record and returns a real error on Zod failure** instead of silently skipping (the old bulk path returned `{error:null}` on skip, producing a false "Saved ✓" with nothing written). The save callback now upserts only the changed record via a functional state update (no whole-list re-write, no stale closure), and strips `_isNew`/`_wasNew` so editor flags don't persist into the JSONB blob. Bulk `saveNewsletters()` kept as an unused fallback.
- **Blast radius:** newsletter-only. Contacts/orgs/events/profile use separate save functions and are untouched.
- Two residual items (sync `sendBeacon` tab-close save, post-save refetch) were deliberately **not** added — they only guard cases Fixes 1+2 already prevent.

---

## 2026-06-05 — Newsletter polish pass: spotlight rework, all-photo crop fix, sticky header, mobile stacking, card styling, footer logo, test-send toggles, list delete

App code (`lib/newsletter.js`, `components/CRMManager.jsx`, `app/globals.css`), a new white-logo asset in Supabase Storage, one DB delete. Effort: medium. `npm run build` passes. Committed + pushed.

- **All photo crop boxes now work** (was featured-only). Spotlight + upcoming + past photos use the `ImageCrop` drag control. The bug: non-featured crops updated the editor but not the preview, because each crop box's aspect ratio didn't match its rendered email box. Proved the wiring was correct (node test of `buildCompact` output), then matched each crop ratio to its real box: spotlight 495/200, upcoming 234/140, past 160/110 (featured already 544/200).
- **Community Spotlight** reworked: full-width 200px banner photo on top, name/blurb below, two inline link buttons (Instagram + website/streaming) via `parseBtn`. Replaced the generic add/remove links list.
- **Mobile stacking:** Membership + Marketing + Spotlight changed from side-by-side message/button to stacked (text on top, button below) to fix phone squeeze.
- **Sticky editor header.** Made the editor action bar `position:sticky`. The real blocker was `app/globals.css` `overflow-x:hidden` on `html,body` (forces a scroll container, kills sticky) — changed to `overflow-x:clip`.
- **Card styling:** banana `#FAD100` left accent bars on Membership + Marketing, all four section bars bumped to 6px, `overflow:hidden` so bars clip into rounded corners, and a uniform `0 4px 14px rgba(0,0,0,0.16)` shadow on all boxes (past-event rows kept flat).
- **White footer logo** (`White-logo-new.png` → trimmed/resized → `newsletter-images/brand/sprout-logo-white.png`), placed bottom-right in a two-column footer; its `#030000` background blends into the footer.
- **Test send** is now toggle pills for Max / Danielle / Morgan + a "＋ Add email" manual extras field; sends to the union (deduped). Passphrase is required for both test and list sends (client + server enforced).
- **List-view delete** button (🗑 + styled confirm) on each saved-newsletter card. Note: deleting via raw SQL while the app is open resurrects the row (app auto-saves the in-memory list back) — delete through the app button.
- Coworking chip "THURSDAYS" → "Sprout-by-Day".

---

## 2026-06-05 — Newsletter: new "Marketing" promo section (acid-green block, editable button)

App code only (`lib/newsletter.js`). Effort: low. `npm run build` passes. Committed + pushed.

Added a new Marketing section to the compact newsletter, modeled on the Membership block but acid green:

- **Two new `COMPACT_SECTIONS` entries** — `marketing` (single textarea + ✨ Polish) and `marketingLink` (single; bare URL → default "Learn more →", or markdown `[Button text](URL)` via the existing `parseBtn()`). They auto-render as editor fields (the editor maps over `COMPACT_SECTIONS`). Placed after `membership`, before `spotlightName`.
- **New MARKETING render block** in `buildCompact()`, between the Membership and Community Spotlight blocks. Mirrors the membership table layout (message left, black button right) with an **acid-green `#C6C902`** background.
- Live tuning with Max: message text **white**; button text **banana `#FAD100`** to match the membership button (both the real link and the empty `[Button link]` placeholder); message has its own **white placeholder** (the shared `cph()` grey reads poorly on acid green); **20px padding** between message and button; message converts **newlines → `<br>`** so pressing Enter in the box adds a line break in the email.

---

## 2026-06-05 — Newsletter polish: section renames, inline links + editable button labels, new no-tagline logo, footer cleanup

Template + data + storage (`lib/newsletter.js`; new logo in Supabase Storage `newsletter-images/brand/`; `sprout_profile.address` updated via SQL). Effort: low. `npm run build` passes. Committed + pushed.

Six changes, mostly in `buildCompact()` / `COMPACT_SECTIONS`:

- **Masthead renamed** "Monthly Sprout" → **"Sprout Monthly"** (display label only; template picker name and `<title>` left as "Monthly Roundup").
- **Spotlight heading renamed** "Community Spotlight" → **"Community Sprout Shout"** (rendered email heading; editor field labels still read "Community spotlight — …").
- **Inline links in any fill-in box.** New `linkify()` runs after `esc()` and converts markdown `[label](https://url)` into a styled fuchsia anchor; wired into `cval()` so every placeholder-using field supports it. No space between `]` and `(`; http/https only.
- **Editable RSVP button label.** The upcoming-event `link` box now accepts a bare URL (default "Sign up / RSVP →") **or** markdown `[Button text](url)` to set both label and URL, via a new `parseBtn()` helper. Field placeholder updated to "Button: URL, or [Button text](URL)".
- **New logo.** Swapped the tagline logo ("Less Bullshit, More Connection") for the **black wordmark + heart, no tagline**. Trimmed surrounding whitespace with `sharp` (1379×769 → 473×224), capped to 624px wide, uploaded to `newsletter-images/brand/sprout-logo-blackheart.png` (new filename; old logo kept), and repointed the masthead `<img src>`. Note: SVG is not usable — email clients don't render SVG in `<img>`; must be a transparent PNG.
- **Footer cleanup.** Removed the website link (site under reconstruction; dropped the unused `website` const) so the footer reads `Brooklyn, NY · @sproutsocietyorg`; changed the address to **24 Scott Ave. Brooklyn, NY 11237** (updated in org settings via `jsonb_set`, not hardcoded); added a **501(c)(3) EIN line** rendering `Sprout Society is a registered 501(c)(3) nonprofit · EIN 83-1298420` from `profile.ein`.

---

## 2026-06-05 — Newsletter editor layout: Send card moved right, preview auto-sizes to the full template

App code only (`components/CRMManager.jsx`). Effort: low (single-file UI layout change). `npm run build` passes.

Two layout fixes to the newsletter editor (`NewsletterEditor`):

- **Send card moved to the right column.** It used to sit in the left form column between Details and Sections, pushing the section-fill fields far down. The left column is now Details → (Auto-fill) → Sections, so the sections sit near the top. The Send card now lives in a new right-side column above the preview, with Test send and Send-to-list laid out side by side (the right column is wide enough).
- **Preview fits the whole template.** The iframe was capped at `calc(100vh - 180px)` with an inner scrollbar. Added a `previewRef` + `previewH` state and a `fitPreview()` that reads the document `scrollHeight` on each `onLoad`; the container height now equals the content height (min 480), so the entire newsletter shows with no inner scrollbar. The page scrolls instead, and the preview grows automatically when the filled-in version runs longer than the empty template. Re-measures live as you type.

---

## 2026-06-05 — Non-techy newsletter tutorial with real annotated screenshots

Docs only, no app code or data change. Effort: medium.

Built a plain-English HTML walkthrough of the newsletter feature for people who have never seen the app — no tech speak, just step-by-step with annotated screenshots.

- Captured 10 high-res screenshots of the live Newsletter UI by driving the running dev server with a throwaway Playwright script (landing, templates, editor, Details/Send/Sections cards, live preview).
- `docs/guides/newsletter-tutorial.html` — references the PNGs in `docs/guides/newsletter-shots/`.
- `docs/guides/newsletter-tutorial-portable.html` — single file with all screenshots embedded as base64 (~0.95 MB). The shareable version; opens or emails anywhere with no broken images.
- 10 steps: open Newsletter → pick a template → meet the editor → fill details → write sections (✨ Polish + 🖼 Add image) → save → the Draft→Pending→Approved→Sent stages → test on yourself first → send to list → find it again.
- Annotations are percentage-positioned numbered pins (so they scale) with plain-language legends, in the Sprout palette (ink/acid/banana/fuchsia/cyan, Lato). Both throwaway capture/inline scripts deleted after.

---

## 2026-06-05 — Wrote + imported the May newsletter, then built the in-app send workflow (Draft → Pending → Approved → Sent) with Gmail sending

App code + new server route + data. Effort: high (multi-file build + outward-facing send + Gmail auth wiring). `npm run build` passes; verified a live test send end to end.

**1. Wrote the May "Monthly Sprout" issue.** Ran the Communications Manager agent against the filled intake brief (`briefs/SnTv1_newsletter-intake-TEMPLATE.md`, NOT the blank `newsletter-2026-06.md` — corrected mid-task). Tightened Max's brain-dump into Sprout-voice copy, fixed typos, left genuinely-blank items blank. Imported it as a real compact-template draft (`nl_may_2026_roundup`) by baking `field_values` + HTML through `buildNewsletter()` and upserting to `sprout_newsletters`.

**2. SnT signup hyperlink + responsive fix** (`lib/newsletter.js`):
- Added an optional `link` field to the compact **upcoming-event** block (`COMPACT_SECTIONS` + `compactUpCard`); renders a clickable fuchsia "Sign up / RSVP →" button. Wired the Show N Tell Google Form to the June 26 card. The editor now shows a "Sign-up / RSVP link" input on every upcoming event.
- **Made the email fluid:** outer container `width:600px` → `width:100%; max-width:600px`, so it fills any phone width instead of forcing horizontal scroll / zoom-out. Improves every compact newsletter.
- Fixed the footer **unsubscribe** (dead Mailchimp `*|UNSUB|*` tag → working `mailto:hello@…?subject=Unsubscribe` + physical address) for CAN-SPAM compliance.

**3. Send workflow** (`lib/schemas.js`, `components/CRMManager.jsx`, new `app/api/send/route.js`):
- New statuses **pending** + **approved** (Zod enum + `NL_STATUS_OPTS`/`NL_GROUPS`/colors). Flow: Draft → Pending → Approved → Sent.
- New **Send card** in the editor: a passphrase field, a **Test send** (type addresses, subject prefixed `[TEST]`, always available), and **Send to list** (bucket selector All/Community/Donors/Prospects with live email counts, enabled only when status = Approved; on success auto-flips to Sent + stamps the date).
- New `app/api/send` route sends via **Gmail API as hello@sproutsociety.org**, reusing the existing Workspace OAuth refresh token (has `gmail.send` scope) — no new API key. Test mode = typed addresses; list mode resolves recipients **server-side from the CRM by bucket** (BCC'd in batches of 45) so it can't be aimed at arbitrary addresses.
- 🔒 Gated by `NEWSLETTER_SEND_SECRET` (the app is public + unauthenticated). Verified 401 on wrong/missing passphrase, 200 + delivered email on a real self-test to hello@.

**Env (added to `.env.local`, must also be set in Vercel):** `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`, `GMAIL_SENDER`, `NEWSLETTER_SEND_SECRET`. Until set in Vercel, sending works on localhost only.

---

## 2026-06-05 — Fixed newsletter "Save failed: violates row-level security policy" (added missing RLS policy)

DB-only change (one RLS policy via Supabase MCP `apply_migration`); no app code. Effort: diagnose low / fix low.

**The bug:** every newsletter save threw `new row violates row-level security policy for table "sprout_newsletters"`.

**Root cause:** `sprout_newsletters` had RLS **enabled but zero policies** — Postgres denies all writes by default, so the table was effectively locked and newsletters had never persisted via the app. It was the only `sprout_*` table missing a policy; every other CRM table (`sprout_contacts`/`orgs`/`events`/`profile`) already carries an identical `anon_all` policy (`FOR ALL TO anon USING (true) WITH CHECK (true)`). Confirmed via `pg_policies`.

**Fix:** applied the same `anon_all` policy to `sprout_newsletters` (migration `sprout_newsletters_anon_all_policy`), bringing it in line with the rest. Verified live. Applies immediately at the DB, no redeploy.

**Security note (discussed + deferred):** this app has no Supabase Auth — RLS is "enabled" everywhere but every policy is wide-open `anon`, and the anon key ships in the client bundle, so the whole CRM is effectively public. Adding `anon_all` to newsletters doesn't weaken anything; it makes the table consistent with the app's existing model. Real lockdown (Supabase Auth + `auth.uid()`-scoped policies on every table) is now a tracked cross-app project that pairs with the planned per-tool Supabase migration.

---

## 2026-06-04 — SOLVED the gigantic featured-image bug + added a drag-to-reposition crop control

App + template change (`components/CRMManager.jsx` + `lib/newsletter.js`; `npm run build` passes). Effort: diagnose high / fix low.

**Root cause (a 4-session bug):** in `buildCompact()`, the featured and spotlight `<img alt="…">` used `cval(...)` for the alt text — but `cval` returns **HTML** (`<span style="color:#c2c2bf;">[…]</span>`) when the field is empty. Inside `alt="…"`, those quotes terminate the `<img>` tag early; the browser's error-recovery drops the real `style` (the `height:200px; max-width:544px; object-fit:cover`), so the image renders at natural size = gigantic. It dodged 3 prior sessions because every fix tweaked the sizing CSS and every test used a non-empty title (which made `cval` return clean text); Max uploads the photo before typing a title, triggering the empty-field path. Confirmed by inspecting the live element (`alt="<span style=" color:#c2c2bf;"…`).

**Changes:**
- **Fix** (`lib/newsletter.js`): featured + spotlight alt now use plain escaped text — `alt="${esc(v.featuredTitle || "Featured event")}"` and `alt="${esc(v.spotlightName || "Member")}"` (the event-card/past-row imgs already used `esc(...)`). Verified in headless Playwright with an empty title → renders exactly 544×200.
- **Crop feature** (Max's follow-up): featured photo gets a **drag-to-reposition** control. `lib/newsletter.js` — featured `COMPACT_SECTIONS` entry flagged `crop:true, ratio:544/200`; img renders `object-position:${esc(v.featuredPhotoPos || "center")}`. `CRMManager.jsx` — new reusable **`ImageCrop`** component shows the photo at the exact 544×200 banner aspect with `object-fit:cover` and pointer-drag to move the focal point (clamped 0–100%), emitting an `object-position` string into `field_values.featuredPhotoPos`. New upload recenters; Remove clears both. No canvas/re-upload — email-safe. `field_values` is `z.record(z.any())`, no schema change.

**Found, not yet applied (needs Max's OK):** `sprout_newsletters` has no RLS policy — every save returns 401 ("violates row-level security policy") and the table is empty. Fix is the same `anon_all` policy the other `sprout_*` tables have.

---

## 2026-06-04 — Monthly Sprout newsletter intake form + Comms agent brain-dump/don't-guess workflow

Virtual-agency docs only (no app code or CRM data change). Effort: medium.

**Goal:** pair the existing SnT event-recap form with a monthly newsletter intake form so Max brain-dumps and the Communications agent writes a clean first draft, filling what it can, leaving unknowns blank, never guessing, and flagging the gaps.

**Changes:**
- **Rewrote** `virtual-agency/employees/Communications/briefs/_newsletter-intake-TEMPLATE.md` to map 1:1 to the live compact **Monthly Sprout** template (`COMPACT_SECTIONS` in `lib/newsletter.js`): headline, intro/thank-you, featured event (title/recap/photo), coworking (note + Thursday happy hour), membership ask, community spotlight (name/blurb/photo), upcoming events (repeat), past events (repeat). The old version mapped to the retired classic roundup. Every field instructs: brain-dump messy notes, leave unknowns blank, do not guess.
- **Updated** `communications-manager-system-prompt_v1.md`: tooling table points at the compact template + the section-mapped intake; Newsletter Draft Protocol rewritten with two hard rules — (a) input is a stream-of-consciousness dump to be tightened into clear/concise/punchy Sprout-voice copy without inventing facts, and (b) never guess: leave blank and end with a "Couldn't fill — need from you" list. Output Standards + Session Workflow aligned (dropped the old bracket-fill/ask-before-inventing lines).
- **Added** `briefs/SnTv1_newsletter-intake-TEMPLATE.md` — Max's filled May 2026 intake (Sprout n Tell Vol.1 featured; Barnun happy hour + Co-Work past; Pat Hopkins spotlight; Sprout n Tell Vol.2 6/26 upcoming). The blank reusable `_newsletter-intake-TEMPLATE.md` was restored so the copy-the-template workflow persists.

---

## 2026-06-04 — Newsletter preview: fix "See more events" hijacking the pane + make every link work + add Instagram button

App + template change (`components/CRMManager.jsx` + `lib/newsletter.js`; `npm run build` passes). Effort: diagnose medium / fix low.

**The bug:** clicking **"See more events"** in the compact-newsletter preview reloaded the iframe and rendered the live CRM **Dashboard** inside the preview pane.

**Root cause:** the preview is an `<iframe srcDoc=…>`, and a `srcdoc` document inherits its base URL from the parent page (`localhost:3000/`). The email's `<a href="#events">` resolved to `http://localhost:3000/#events`, so clicking it navigated the iframe to the live app, which booted and rendered the Dashboard.

**Fix (preview-only):**
- New `previewHtml` `useMemo` in `NewsletterEditor` injects `<base href="about:srcdoc">` into the `<head>` so fragment links scroll within the iframe instead of loading the app. The stored/sent `built.html` is untouched.
- Sandboxed the preview iframe (`sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"`) — scripts off as defense-in-depth, popups allowed so `target="_blank"` links open.
- Moved `id="events"` off a stray `<a>` (which sat between `</tr>` and `<tr>` and got foster-parented out of the table) onto a real `<tr id="events">`, so the scroll target is reliable.

**Then made the other links real:**
- Membership button got `target="_blank" rel="noopener noreferrer"`.
- Footer website + IG handle changed from plain text to clickable links (website https-normalized; IG → `instagram.com/<handle>`).
- Added a new fuchsia "● Follow @handle →" Instagram button in the intro area (there was no IG button before; the handle only appeared as footer text). Pulls from `profile.igHandle`; blank → placeholder. Solid fuchsia + `●` glyph since email clients don't render CSS gradients/SVG.

**Note:** the base-injection + scroll-target + membership-`target` work landed in commit `b4be500` (bundled with the Polish version-history change below). This commit adds the footer links + IG button (`lib/newsletter.js`) and the sandbox `allow-popups` line (`CRMManager.jsx`). Email caveat: Gmail/Outlook strip `id` anchors, so the scroll only works in the in-app preview + hosted view; `target="_blank"` does ship to the real email.

---

## 2026-06-04 — Newsletter Polish: non-destructive result card with version history

App code change (`components/CRMManager.jsx`; `npm run build` passes). Effort: medium.

**The ask:** the ✨ Polish button overwrote the field silently, destroying the original draft. Make it non-destructive — show the agent's rewrite in a new box with an explicit "add" action, keep the original, and allow re-polishing.

**Built (in `NewsletterEditor`):**
- New per-field `polishOut` state: `fieldId -> { apply, versions:[string] }`. `runPolish` no longer calls `apply(...)` directly — it **appends** the result to that field's `versions` array, leaving the field untouched.
- New `polishPanel(fieldId)` renderer — an acid-yellow result card shown directly under the field (original stays visible above). Each re-polish stacks a new numbered version (`v1 · v2 · v3 · latest`), each with its own **✓ Use this** button. A single **✕ Discard** clears the card.
- `usePolishVersion` applies the chosen text + clears the card; `clearPolish` discards.
- The Polish button relabels to **✨ Re-polish** once a result exists. Wired into both call sites: single copy fields (Headline, Intro, etc.) and per-item repeat fields (event entries).
- Layout/version behavior chosen by the user: inline card (not a popup) + keep all versions (not latest-only).

**Also in this commit (folded in):** the prior session's large uncommitted `NewsletterView` refactor (templates-on-top landing; `mode` `list|pick|edit` → `list|edit`; `startNew()`), left on disk across sessions, is committed here so the tree stops drifting. Reverted a leftover debug marker in `lib/newsletter.js` (`border:6px solid red` on the featured `<img>`, from the prior gigantic-image hunt) back to `border:0`.

## 2026-06-04 — Compact newsletter masthead: "MONTHLY ROUNDUP" → "MONTHLY SPROUT"

One-line template tweak (`lib/newsletter.js` only; `npm run build` passes).

- The masthead right-column label in `buildCompact()` read `Monthly Roundup` (rendered uppercase via `text-transform:uppercase`). Changed the literal to `Monthly Sprout` at `lib/newsletter.js:233`.
- Display-only. The template picker `name` ("Monthly Roundup") and the `<title>` tag ("Sprout Society Monthly Roundup") were left untouched.
- Commit staged `lib/newsletter.js` only. The pre-existing uncommitted `components/CRMManager.jsx` NewsletterView refactor (open handoff) and a line-endings-only no-op in `lib/schemas.js` were deliberately excluded.

## 2026-06-04 — UNRESOLVED: featured newsletter image still renders gigantic (handoff to a fresh convo)

Debugging session. The compact newsletter editor preview still renders an uploaded Featured photo at full natural height (spilling past the email-card edges). All fixes failed from the user's POV — handing off.

**Code changes that ARE on disk + committed/pushed (and proven correct):**
- `lib/newsletter.js`: featured `<img>` `height:auto` → fixed **200px window** with `object-fit:cover; object-position:center; max-width:544px`, wrapped in a `<td height="200" style="height:200px">`; empty placeholder shares the same 200px cell. Upcoming-event card img → `height:140px; object-fit:cover`. (200px version supersedes the earlier 260px in `3e4186a`.)
- Verified the disk code is correct: a `node` import of `buildNewsletter({templateId:'monthly-roundup-compact', fieldValues:{featuredPhoto:...}})` returns HTML containing exactly `height:200px; object-fit:cover; max-width:544px`. Routing confirmed: `buildNewsletter` → `buildCompact` at `lib/newsletter.js:464`.

**Failed remediation attempts (none changed the user's preview):**
1. Hard-refresh (Ctrl+Shift+R) to bust the `built` `useMemo` cache.
2. Suspected broken compile serving a stale build — ruled out (editor renders fine).
3. Killed the node process on port 3000, deleted `.next/cache`, restarted `npm run dev` fresh — still broken.

**Key clue:** the rendered image exceeds `max-width:544px` and ignores `height` — behavior the current disk code cannot produce → the preview is executing code different from disk (stale/baked HTML), not a CSS problem.

**Strongest untested lead for next convo:** a large **uncommitted** refactor of `NewsletterView` in `components/CRMManager.jsx` (templates-on-top landing; `mode` `list|pick|edit` → `list|edit`; added `startNew()`). Verify the preview iframe still reads the live `built.html` (recomputed `useMemo`) and not a stale baked `draft.html`. Decisive test: drop a temporary visible marker into `buildCompact`'s featured block and reload — if it doesn't appear, the preview isn't running current `buildCompact`. Also confirm the browser is on localhost:3000, not the deployed Vercel site. `components/CRMManager.jsx` left uncommitted for the user to finish.

## 2026-06-03 — Compact newsletter: render Headline + Intro greeting block (+ Polish key / grant-tool build diagnosis)

App code change (`lib/newsletter.js`). Effort: diagnose medium / fix low.

- **Headline + Intro now render.** The compact editor's **Headline** (`v.headline`) and **Intro / thank-you** (`v.intro`) fields had no visible home — `headline` rendered nowhere and `intro` only fed the hidden inbox-preheader `<div>`. Added a visible greeting block (headline 22px/900 + intro paragraph, `cval` placeholder pattern) at the top of `buildCompact()`, between the masthead rule and Featured.
- **Featured photo banner 260px → 200px** (`object-position:center`, dropped the placeholder padding wrapper) — Max's tuning in the same file.
- **Polish "API key didn't match" — resolved as a Vercel config issue, no code change.** The deployed app reads `ANTHROPIC_API_KEY` from Vercel; a stale/wrong value lived under that name on the **`sprout-crm-tool-next-js`** project (and Max had initially opened the wrong project). Local `.env.local` key verified valid (curl → 200). Max edited (not added) the key under Settings → Environments → Production + redeployed → Polish works.
- **Diagnosed (and locally fixed) a build break in a *different* repo.** The redeploy surfaced a *Build Failed* for `sprout-grant-tool` (GitHub `mhperkins/sprout-tools`): `Error: supabaseKey is required` from a module-scope `createClient(url, SUPABASE_SERVICE_ROLE_KEY)` evaluated during `next build` page-data collection. Fix (lazy-init the client inside the handlers in `app/api/ai/upload/route.js` + `upload-image/route.js`, remove the dead `export const config`) is verified green locally but **uncommitted/unpushed** to that repo, pending authorization.
- Swept in the prior session's orphaned delivery slide (committed in code, never added as a file).

## 2026-06-03 — Newsletter: Save draft + auto-save on navigate-away + persist on reload

App code only (`components/CRMManager.jsx`). `npm run build` passes. Effort: medium.

- **`💾 Save draft` button** — persists to Supabase but stays in the editor. The old "Save" (which closed back to the list) is now **"Save & close"**. A new draft adopts its generated id on first save so repeat saves update in place instead of duplicating.
- **Auto-save on navigate-away** — the editor saves on unmount (← Back, sidebar view switch) and on tab close (`beforeunload`). Guarded by `draftHasContent()` so a blank new draft isn't saved; suppressed (`suppressAuto` ref) on Delete and explicit Save-&-close so a deleted newsletter isn't resurrected and an explicit save isn't double-written.
- **Persist on reload** — `NewsletterView` snapshots `{mode,draft}` to `localStorage` (`sprout_nl_editor_v1`) on every change and restores it once on mount (in a `useEffect`, guarded by a `restored` ref, to avoid an SSR/hydration mismatch). A reload mid-edit returns to the editor with the draft intact, even a never-saved new one; cleared on return to the list.
- **Duplicate trap fixed** — the new-draft id is a deterministic slug, so auto-saving then returning with a stale `id:null` snapshot would regenerate the same base id and bump to `_2`. `onAutoSave` now writes the saved rec (with its assigned id) back into the localStorage snapshot so restore returns the id.
- **Mechanics** — new editor callbacks `onSaveStay`/`onSaveClose`/`onAutoSave` replace the single `onSave`; `makeRecord(d)` factors the shared id-assign + html-bake; `draftRef`/`builtRef`/`autoSaveRef` capture latest values for the unmount cleanup.

## 2026-06-03 — Fix: cap newsletter photo blocks to fixed-height banners

App code change (`lib/newsletter.js` only). An uploaded featured photo was rendering at full natural height and dominating the page.

- **Featured photo** in `buildCompact()`: was `width:100%; height:auto` (a tall portrait ran floor-to-ceiling) → now a fixed **260px** banner with `object-fit:cover`.
- **Upcoming-event card photo** in `compactUpCard()`: same fix → fixed **140px** banner with `object-fit:cover`, so a portrait can't blow out the 2-up card.
- `object-fit:cover` renders in the in-app preview and modern email clients; older Outlook ignores it and shows the bounded box. Spotlight (64×64) and past-row (max-160px) images were already bounded — unchanged.

## 2026-06-03 — Web & Graphic Designer employee + in-app compact newsletter (template, section editor, Comms "Polish" AI, image uploads)

App code + data-infra change. `npm run build` passes.

**New virtual-agency employee — Web & Graphic Designer** (`virtual-agency/employees/Design/`): system prompt + job description + work-log + `briefs/`/`sprints/`, mirroring the Communications pattern. Primary job = designing the HTML newsletter. Prompt carries the brand rules (palette, Lato, cyan→fuchsia→acid→banana accent rotation), email-safe HTML rules (tables not flexbox, inline styles, ~600px, absolute image URLs, bulletproof buttons), the Canva pixel-exact-vs-editable limit, and the Communications↔Design handoff. Org doc updated.

**Compact monthly-roundup design** (`docs/newsletter/monthly-roundup-compact.html`): removed the black top trim (+ acid rule under the masthead), sized to ~7in tall on a phone (measured with throwaway Playwright scripts), restructured to: Featured event photo block (Sprout n Tell) + a "See more events" `#events` jump → Coworking promo (permanent Tue/Thu + Thursday Happy Hour, not an event) → Membership → Community Spotlight → Events (Upcoming 2-up + Past rows). In-email anchor caveat: Gmail/Outlook strip `id` anchors.

**In-app newsletter system** (`lib/newsletter.js`, `components/CRMManager.jsx`):
- Added the compact as the **primary** template `monthly-roundup-compact` ("Monthly Roundup"); the old one is now "Monthly Roundup (Classic)".
- New `COMPACT_SECTIONS` structured model + `buildCompact()` renderer (not bracket-extraction); `buildNewsletter` delegates for the compact id.
- **Section-based custom fill form**: each section is its own field; single boxes for copy, repeat sections (Upcoming/Past events) start with one entry + a "＋ Add another event" button. Live iframe preview as you type.

**Stream-of-consciousness → Comms "✨ Polish"** (`app/api/polish/route.js`, new `@anthropic-ai/sdk`): server-side Anthropic call (Haiku 4.5, prompt-cached system = condensed Communications voice/rules) rewrites a brain-dump into 1–2 Sprout-voice sentences. Button on every copy field. Requires `ANTHROPIC_API_KEY` (server-side; `.env.local` + Vercel) — placeholder appended to `.env.local`.

**Image uploads** (`lib/services.js`, Supabase Storage): new public `newsletter-images` bucket (migration `newsletter_images_storage_bucket`: anon insert + public read). "🖼 Add image" buttons on the featured photo, spotlight, and each event entry upload via `uploadNewsletterImage()` and store a public URL (works in app preview and email). The logo is now hosted in the bucket too (`brand/sprout-logo.png`, hardcoded into `buildCompact`), fixing the old relative-path-breaks-in-email problem.

## 2026-06-03 — Effort-Level Protocol authored + saved to global and project memory

Config/memory only, no repo code or data change (all artifacts live outside the git repo).

- Wrote the **Effort-Level Protocol**: the word `effort` (or my own judgment on a big/multi-step/hard-to-reverse task) triggers an opening `Effort: <low|medium|high|max/ultra> — <why>` line; debugging splits into `diagnose / fix` with fix never exceeding diagnosis; data-loss surfaces go max on both; match effort to the cost of being wrong; autonomous mid-task re-tiering under bypass permissions (report, don't ask).
- Saved to **Sprout project memory** (`memory/effort-level-protocol.md`, type `feedback`, + `MEMORY.md` pointer).
- Saved to **global `~/.claude/CLAUDE.md`** as a new "Effort-Level Protocol" section (between Permissions and Git Commands) so it applies across all projects.
- Open: the project-memory copy is now redundant with the global rule — pending Max's call whether to delete it or keep it as a backup.

---

## 2026-06-03 — Sheet reconciliation pass (analysis only, no changes)

Deduped the three real contact sheets surfaced by the links pull against the live CRM roster (~130 contacts, matched by email): **Check-In (21 rows), Show N Tell – Interest Form (23 rows), Luma Attendees/Subscribers (45 rows) → 0 net-new contacts.** Everyone with real contact info is already in the CRM. The Luma sheet is the original donor/member base; Show N Tell "guest names" are headcount notes, not leads. Flagged (not acted on): a Luma row with display name "Tyler Ricci" but first/last "Jake Fleshner". `sprout_newest_followers` excluded per Max — it's an IG triage sheet, not contacts. No code or data change.

---

## 2026-06-03 — "How did you hear about us" contact field + key-links reference memory

App code + data + memory change (`lib/schemas.js`, `components/CRMManager.jsx`, `mcp/server.js`; `npm run build` passes).

**New `how_heard` field (referral/attribution):**
- Added `how_heard` (optional string, JSONB-only, defaults `""`) to `ContactSchema`.
- Surfaced in the **Add** modal, **Edit** modal, and **detail panel** ("How they heard:").
- **Sheet/CSV importer** now auto-detects a "how did you hear / referral / source" column (`detectSheetFields`), merges it (`NL_MERGE_FIELDS`), and sets it on new imported records.
- **MCP** `create_or_update_contact` accepts `how_heard` (input schema + `applyContactInput` merge via `fillScalar`). Requires a window reload before the running server picks it up.
- **Populated 14 existing contacts** from the Sprout Society Check-In (Responses) sheet, matched by email, via one `jsonb_set` batch (no SQL column to sync). Skipped the Test row and a junk "." answer.

**Reference memory — org links:**
- Created `memory/sprout-key-links.md` cataloguing 18 links pulled from the master "Sprout Society - Links" Google Doc, the `#sprout-links`/`#sprout` Slack channels, and Givebutter `get_campaign`: membership, scholarship, Luma, Discord, 6 Google Forms, 7 key Drive files. Indexed in `MEMORY.md`.

**Follow-ups:** referral-name answers (Cody, Izzy, Jesse, etc.) map to existing contacts but are stored as literal text — a future pass could resolve them into a referral graph.

---

## 2026-06-03 — Donor contact list shows Campaign (Givebutter) instead of Affiliation

App code change (`components/CRMManager.jsx` only; `npm run build` passes). Display-only — no data-side change. The **Campaign** field (visible) + hidden **`campaign_id`** (rename-proof Givebutter key in the `data` JSONB blob, never rendered) were already built a prior session and already populated on every donor at import time, so this session only added the two display surfaces.

- **List column:** in the Donors bucket the header reads **Campaign** with a 🎗 chip showing `c.campaign`; Community/Prospects keep **Affiliation** with the 🏢 org chips. One conditional on the `<th>` and the `<td>`.
- **Detail panel:** donors get a new **Campaign (Givebutter)** section (🎗 chip), rendered only when `contact.campaign` is set, placed above Affiliations.
- The hidden `campaign_id` was untouched and is still never shown.
- Note: `CAMPAIGN_OPTS` is a synced static snapshot, not a live pull — say "refresh the campaign list" after any Givebutter campaign add/rename.

---

## 2026-06-03 — Open-web enrichment pass on the imported IG prospects + orgs

Data-only (no app code). After the first IG import landed, the Desktop research flagged that some accounts (Polo Bear, Havi Tatu, the `@goldenarmyfitness_j` "Staton" lead) have off-IG web footprints. Max asked for an independent research pass on all the new prospects + orgs. This is the complementary half of the two-surface split: Desktop+Chrome reads IG directly; Claude Code in VS Code reads the open web.

- **Method:** pulled the 15 imported prospects + 3 orgs from the CRM (handles + notes), ran **6 parallel research agents** (WebSearch/WebFetch) over clustered targets, each told to report only source-cited facts and never fabricate a name/email/location.
- **Write path:** merged every verified finding into the **existing** records via the `sprout-crm` MCP merge tools (all returned `merged:true`, no new rows). Each record got blank `email`/`website`/`phone` filled, a dated `— WEB ENRICHMENT (open web, 2026-06-03)` block appended to `notes`, and a `[research]` touchpoint logged.
- **Best finds:**
  - **Jesse Staton** (`ind_jesse_goldenarmy`) — surname **confirmed** (Jesse Staton, male; not "Jessica"); founder/CEO **Golden Army Fitness LLC**, Brooklyn; "Soul Aligned" = a content series, not a business; runs a "Readers" literacy + mental-wellness initiative (strong Sprout fit); press in Disrupt + CanvasRebel. Set `last_name="Staton"`.
  - **Kyra Bowie** (`ind_kyra_bowie`) — public **email kyrabowie@gmail.com** + site; AEA stage manager, full credit list, Transcend Streaming producer.
  - **Aliana / Cozy By Aliana** (`ind_aliana_cozy`) — **email cozybyaliana@gmail.com** + Big Cartel shop; SUNY Oneonta (Digital Art + Psychology); **Long Island confirmed, no Brooklyn dates** (geo gap real); surname still unknown.
  - **Bar Nun** (`org_bar_nun`) — "The Bar Nun Life LLC", founder **Cullie Poseria**, **namaste@barnun.life / 929-295-6644**, recurring free "Dry Social" events (next 6/7) — confirms a live dry-happy-hour partner.
  - **Floorwork Arts Collective** (`org_floorwork_collective`) — Brooklyn interdisciplinary theatre collective, founded Spring 2024; co-founder **Mara Einson is an existing CRM contact** (`ind_mpvhkubvmyq9`) → linked as `primary_contact_id`.
  - Also enriched **Avi Ash** (Bed-Stuy, born ~1992, $1,250–3,000 price band), **Jonathan Puente** (NY/LA/London reach, AD/Elle Decor/NYFW press), **Fabian Guhl** (full name Fabian-Carlos Guhl, "Harmonic Water Flow"/Watsu, Oceanic Ventures Retreats).
- **Two flags raised:**
  - ⚠️ **Comadre Crafts** (`org_comadre_crafts`) — the handle `@comadrecrafts` resolves to a **San Diego, CA** maker pop-up (Krysta Hughes & Patricia Nieves), not a Brooklyn org. Likely a name-only triage mismatch; record flagged, Max to re-confirm the handle before any outreach.
  - 🔎 **Polo Bear** (`ind_polo_bear`) — do **not** conflate `@poloirpcu` with "AC2BSK", a separate documented Bushwick "Polo" muralist; no off-IG identity found for `@poloirpcu` itself.
- **Thin off-IG (need the browser surface):** Lauren Wax (etc.pr's site/email/clients aren't publicly indexed — behind the IG bio link), Haley Sumner, Havi Tatu, Polo Bear — details live on IG/YouTube only.

---

## 2026-06-03 — First live IG import (21 records) + dedupe/merge pass

Data-only (no app code). Max imported the first real batch of Instagram deep-dive JSONs — 6 orgs + 15 individuals from the @sproutsocietyorg follower scrape — then asked for validation and a dupe check. Found and resolved 3 cross-id duplicates against earlier May scans.

- **Validation first:** ran all 21 records through the real `validateContact`/`validateOrg` Zod gates (throwaway script, mirroring the import path with the forced `segment:"prospect"`). **21/21 valid, 0 skipped.** Enums, `YYYY-MM-DD` dates, `next_actions[]` shape, `email:null`, org role tokens in `tags` — all clean.
- **Dupe check (via `check_existing` on all 21 handles):** 18 clean, **3 collisions** — each an old May record under an auto-id colliding with the new clean-slug import. The import only dedupes on **exact `id`**, so auto-id (`org_mph7megb6x54`) vs slug (`org_bar_nun`) couldn't collide → duplicates. In every case the *old* record held the true relationship and the new import had wrongly reset it to a fresh prospect.
- **Merged 3 → kept the clean slugs, folded in the real history, deleted 4 stray rows:**
  - **Bar Nun** (`org_bar_nun`): status → `active`; folded in the Sprout Happy Hour collab (1×/month) + "sober events in Brooklyn" + the 5/12 touchpoint. Deleted `org_mph7megb6x54`, `org_mp2wv8ddgsq2`.
  - **Avi Ash** (`ind_avi_ash`): → **Community**/`active`; folded in the 5/19 Show n Tell Reddit history, 2 touchpoints, the Danielle next-action log. Deleted `ind_mossl72vzb75`.
  - **Aliana** (`ind_aliana_cozy`): → **Community**; preserved her "Follow up about SnT" (6/05) action + dry-happy-hour note alongside the new collage outreach. Deleted `ind_mpn2uirwwq20`.
  - Net: Avi + Aliana correctly left Prospects (already engaged).
- **Name placeholders (Max's call):** the 3 no-name records were kept (not dupes) with their IG handle copied into `first_name` until real names surface — `ind_polo_bear` → `@poloirpcu`, `ind_rsri` → `@melodysri21`, `ind_zinnergy` → `@zinnergy`.
- **Method:** all merges/deletes via `supabase` MCP `execute_sql` (targeted `jsonb_set` to preserve every other field + keep promoted SQL columns in sync; verified survivors before deleting). No app code changed.
- **Open idea:** extend the donor cross-check into a general handle/email pre-check in the Import preview so *any* existing match (not just donors) gets flagged before it creates a cross-id duplicate.

---

## 2026-06-03 — Imports all land in Prospects + one-click "Move to" bucket changer

App code change (`components/CRMManager.jsx`; `npm run build` passes; uncommitted at session start, committed by this update). Simplified how the import routes contacts across the Community/Donor/Prospect buckets, and added a fast way to reclassify afterward.

- **The question:** with three contact lists now, how does the import know where to put each person? Orgs are easy (they have no segment, they just land in Orgs). The community-vs-prospect-vs-donor split is the hard one because the three buckets are knowable in different ways (donor = a verifiable money fact; community = already engaged; prospect = a target you haven't built the relationship with yet).
- **Decision = keep it dead simple:** **all imports land in `prospect`.** No per-record segment logic in the JSON, no decision tree for the research surface to follow. `prepareImportItem` now forces `segment:"prospect"` on every imported individual, overriding whatever the JSON says. A fresh follower scrape is by definition a list of prospects.
- **Givebutter donor cross-check (harmless bonus):** before validation, each imported person is matched against existing CRM donors (the 26 from the Givebutter import live in the CRM as `segment:"donor"`). A match by **id, email, or @handle** auto-upgrades prospect → donor and shows it in the preview as a heal note (`matched existing donor → Donors`). Catches the rare re-import of someone who already gave.
- **New "Move to ▾" control in the contact detail panel:** a `Bucket: [current]  Move to ▾` line under the status row. Click → pick one of the other two buckets → instant move + toast, no modal, no save, no confirm (deliberate single action, reversible). The Edit-modal Bucket selector (with its confirm) still exists for when you're already editing. Triage now happens in one click after reading the person, instead of three clicks deep in the Edit modal.
- **Consequence flagged:** re-importing an existing contact by id resets their bucket to prospect unless they match a donor. For the fresh-follower pipe that's the intended behavior.

---

## 2026-06-03 — IG deep-dive JSON contract doc + where CRM research actually runs

Docs only, no app code or data change. New `docs/guides/ig-deep-dive-json-contract.md`. The session clarified a platform reality and produced a Desktop-readable output contract for the Instagram research workflow.

- **Where IG research runs (the clarification):** Max asked Claude Code (VS Code) to scrape @sproutsocietyorg's recent followers and save a triage sheet. **Claude Code in VS Code cannot scrape Instagram** — it has no browser bridge (no browser-control tool, no MCP to point at; a plain WebFetch can't log into IG or render its virtualized followers modal). **The scrape + deep research must run in Claude Desktop, which is wired to the Claude-in-Chrome extension** — that's the surface driving the logged-in IG session and reading the DOM (what "through web search" always meant). Division of labor: **Desktop+Chrome = research/scrape surface; Claude Code (VS Code) = landing zone** (filter, `check_existing` dedupe, import).
- **Settled workflow order:** (1) Desktop+Chrome scrapes followers → lean triage sheet. (2) Max verifies, picks keepers. (3) Desktop+Chrome deep-researches **only the keepers** and emits import-ready JSON (its research protocol drives the research; our contract defines the output shape). (4) JSON comes back to Claude Code → `check_existing` per handle → merge dupes, import the rest. Triage sheet first, deep dives only on verified keepers; never import unverified people.
- **New doc — `docs/guides/ig-deep-dive-json-contract.md`:** a self-contained, Desktop-readable restatement of the import JSON contract so the research project can consume it without reading the codebase. Covers the two silent-failure modes (Zod strips unknown keys; one invalid enum drops the whole record), full org + contact examples using real accounts from Max's scrape, the allowed-enum table with the common traps (`arts`, `musician`, `photographer`, `community builder` with a space), ID format, priority-role→`tags` mirroring (orgs have only `tags` for roles), the mandatory dual `next_action`/`next_actions[]` rule, touchpoint shape, the "fold tier/confidence into notes trailer" rule, and a "thin/unsure accounts → leave out, don't fabricate" section. Companion to `instagram-to-crm-import-spec.md`, but written for the research surface rather than this project.
- **Live-run status:** Desktop produced a ~20-row triage sheet (e.g. `@floorworkco`, `@barnun.life`, `@jonathanpuentephoto`, `@cozzybyaliana`, `@comadrecrafts` flagged art/event_host/org; most others "no visible signal"). Deep dives happen in Desktop next; JSON returns here for dedupe + import.

---

## 2026-06-03 — Deliveries organized into date subfolders

Housekeeping + convention change, no app code or data change. Reorganized `docs/deliveries/` so every delivery slide lives in a per-day subfolder.

- **Reorg:** moved the existing flat slides into `docs/deliveries/<YYYY-MM-DD>/` — `2026-06-01/` (1 slide) and `2026-06-03/` (Instagram-import-pipe + the day's other slides). Moves done with `git mv`; tree clean.
- **Convention updated** in CLAUDE.md (gitignored, local): End-of-Session Protocol **step 4** and the standing delivery-slide note now say to save the slide to `docs/deliveries/<YYYY-MM-DD>/`, creating the folder on the day's first delivery. All deliveries from the same day live in that day's folder.

---

## 2026-06-03 — Instagram → CRM import pipe: spec, tags field, hardened import, org type tags

App code + docs change (`lib/schemas.js`, `components/CRMManager.jsx`, new guide). `npm run build` passes. Designed the **two-surface workflow** for bringing Instagram followers into the CRM and hardened the import path that receives them. **Not committed before this entry** — stacks on the three prior same-day uncommitted changes (segments, donor campaign selector, affiliations).

- **Why two-surface, not a rebuild:** investigated how the user previously scraped IG ("through web search" turned out to be **Claude in Chrome** driving their logged-in session and reading the DOM — not Composio, not the API, not a hosted scraper). The official IG Graph API blocks follower enumeration and user search entirely; `business_discovery` only reads other Business accounts' public posts. Conclusion: keep the browsing in **Claude in Chrome** (more accurate — authenticated session + adaptive profile visits; Playwright would share the same DOM-virtualization ceiling and add an auth handicap), and make **this project the clean landing zone**.
- **Import spec** (`docs/guides/instagram-to-crm-import-spec.md`, new): the exact JSON contract Claude in Chrome must emit so records land with zero silent loss. Documents the two silent-failure modes (Zod strips unknown keys; invalid enum drops the whole record), the org/contact/touchpoint shapes, the dual `next_action`/`next_actions[]` rule, dedupe-via-`check_existing`, and a priority-classification table. Verified the example JSON against the real schemas with a throwaway script (deleted).
- **`tags` field** added to `ContactSchema` + `OrgSchema`. Closes a latent bug: `ImportView` already passed `tags` through, but neither schema had the field, so Zod silently stripped every tag on every import. Now free-form labels (`instagram_sourced`, `nyc`, `wellness`) and role tokens persist and are filterable. Additive, non-enum — no schemas-sync risk, defaults to `[]`.
- **Import view hardened** (the landmine fix): the preview now runs the real Zod validators per record and shows **✓ ready / ✗ will be skipped** with the field error, instead of silently dropping records in `saveContacts`. Added an **auto-heal** layer (`normalizeImportRecord`) that fixes predictable enum slips before validation — `musician→music`, `artist/arts→art`, `community builder→community_builder`, `host/organizer→event_host`, plus `segment`/`status`/`category` synonyms and legacy singular `relationship_type→relationship_types[]`. Each fix shows as "↻ auto-fixed:"; unmappable roles coerce to `other` (record survives) rather than dropping. Import button reports skipped count and is disabled when nothing valid.
- **Priority roles across people AND orgs:** the four high-signal roles (`music`, `art`, `event_host`, `community_builder`) auto-mirror from a contact's `relationship_types` into `tags`. Orgs (no `relationship_types` field) store the same tokens in `tags` directly, so one filter value spans both record types. `partner`/`attendee`/`other` stay low-signal/untagged.
- **Org type tags (UI):** new **Type column** on the Orgs list rendering role chips with the same `type-tag` styling + `REL_TYPES` labels the Contacts list uses (reads `o.tags`, role tokens only). Added the same multi-select **Type picker** (Music / Art / Event Host / Community Builder, via new `ORG_ROLE_TAGS` constant) to the org Add + Edit modals, toggling tokens in `tags`. `tags:[]` added to the org blank state.

---

## 2026-06-03 — Comms Manager proofed the Sprout n Tell IG caption + first retro loop

Virtual-agency work, no app code or CRM data change. Ran the Instagram caption for the first Sprout n Tell through the **Communications Manager** agent (spawned via the Agent tool with its `_v1` system prompt), then closed the retro loop into the prompt.

- **Proof + alternates:** Comms flagged the caption's issues (hype words "HUGE"/"amazing", all-caps shouting, stiff "if/then" CTA, "Sprout n Tell's" wrong apostrophe → "Sprout n Tells", "signup" → "sign up"; no em dashes present) and delivered a clean revision. On request it produced 3 alternates (short/punchy, warm/reflective, recurring-detail-first). Max chose the **first revision** (recap + thank-you angle).
- **New work-log convention:** created `virtual-agency/employees/Communications/work-log.md` — an append-only ledger for small one-off deliverables (caption proofs, quick edits) that don't merit a `sprints/` file. Logged this entry with the selected copy. Distinction recorded: `sprints/` = planned multi-task work, `briefs/` = per-issue newsletter intake, `work-log.md` = ad-hoc deliverables.
- **Retro loop into the system prompt:** captured *why* the chosen caption beat the alternates (anchored in the real event vs. describing the concept; concrete physical image over abstract praise; gratitude naming real actions; CTA woven into the warmth, not bolted on) and promoted those four durable lessons into a new **"Learned style preferences (retro notes)"** section under Sprout Voice in `communications-manager-system-prompt_v1.md`. The work log holds the case file; the system prompt is what actually trains future copy (the agent doesn't read the log between sessions).
- **Files:** `virtual-agency/employees/Communications/work-log.md` (new), `virtual-agency/employees/Communications/system-prompts/communications-manager-system-prompt_v1.md`.

---

## 2026-06-03 — Givebutter contacts imported into the Donors tab

Data-only pass (no app code change). Pulled the full Givebutter contact + transaction set via the `givebutter` MCP and loaded **26 records** into the Donors segment, each assigned to its actual campaign.

- **Source:** `list_contacts` (30 contacts, 2 pages), `list_transactions` (24 transactions, 2 pages), `list_campaigns` (5). Campaign per donor came from the **transaction record** (not guessed). `total_contributions` confirmed to be in **cents** (matches `last_donation_amount` dollars); used the transaction `amount` (dollars) for `financial_relationship.total_given`.
- **Write path:** the MCP `create_or_update_contact` tool exposes no `segment`/`campaign`/`financial_relationship` params, so the import ran through a throwaway `scripts/import-donors.mjs` that mirrors `saveContacts` exactly — same `validateContact` (Zod) gate + SQL-column promotion (`id, record_type, first/last, email, relationship_status, next_action_date, data`) — upserting `sprout_contacts` with the **service-role key** (RLS-safe). All 26 validated clean (0 skips). Script deleted after the run.
- **Per donor:** `segment="donor"`, `campaign` + `campaign_id`, `relationship_status="warm"`, `financial_relationship {has_given, total_given, grant_history:[]}`, address + alt-contacts in `notes`, and a dated `touchpoint` ("Donated $X to <campaign> via Givebutter") carrying their giving-space message where present.
- **Dedupe (CRM side):** Jodi Kaplan ×3 → 1 `ind_jodi_kaplan` (kept the record with the gift + address; alt phone in notes); Danielle Karlik ×2 → 1 `ind_danielle_karlik` (alt email `dcoren11@gmail.com` + alt phone in notes). **Danielle Kastenbaum skipped** — staff, already `ind_danielle_kastenbaum`, $0. Household links noted: Adam↔Chelsea Lieb (shared email), Madeleine Kassimir↔Maddee Siegel (shared phone).
- **Zero-dollar contacts:** Chelsea Lieb + Maddee Siegel imported as `cold`, no campaign, `has_given:false` (in the donor system, no gift recorded).
- **Reconciliation:** Sprout Society x Designs that Donate = **23 donors / $1,735** — an exact match to the campaign's reported `raised`/`donors`. Support Sprout Society = 1 / $10 (Pranav Kadam).
- **⚠️ Open:** the 3 Jodi + 2 Danielle duplicates still exist **in Givebutter itself** (only the CRM was deduped); the Givebutter API key was exposed in chat earlier and should be rotated.

---

## 2026-06-03 — Affiliations: contacts link to orgs AND events as badges

App code change + a data pass. Renamed the contact "Organization" link to **"Affiliation"** and turned it into a multi-select of organizations and/or events, shown as badges. Builds on the same-day contact-segments + campaign work (all still uncommitted).

- **Data pass first (no code):** the 13 untyped event-attendee contacts got `relationship_types:["attendee"]` + a note recording the event attended and what they want (only from check-in data; "not specified" where blank). Added to their event's attendee list: 11 walk-ins → **Show n Tell** `evt_mordmhe4e6nj` (23→34 `contact_ids`), Remy Litvin + Kingsley Udoyi → **Sprout Happy Hour** `evt_mph6ux3tk6un` (1→3). Event-membership edits went through `execute_sql` on the `data.contact_ids` blob (no MCP event-write tool exists); contact type/notes went through the `create_or_update_contact` MCP tool. Flagged that Kingsley's check-in is dated 5/26, not the 5/28 happy hour.
- **Design decisions (asked, user chose):** (1) event affiliations **reuse the existing `event.contact_ids` attendance link** — one source of truth, the 🗓/✓ badges + RSVP screens stay in sync (vs. a separate list that could drift); (2) orgs become **multiple** (`org_ids` array) vs. the old single link; (3) rename scope = **contact views only** (the Organizations section keeps its name).
- **Data model:** new `org_ids` array on `ContactSchema` (JSONB). Legacy `org_id` SQL column kept and mirrors `org_ids[0]` for backward compat + the MCP. `lib/services.js` migrates `org_id → org_ids` on read (`mergeContact`) and re-mirrors `org_ids[0] → org_id` column on write (`saveContacts`). **Zero migration** — existing single-org contacts auto-upgrade on read.
- **New `AffiliationField` component** (`CRMManager.jsx`): removable chips (🏢 orgs cyan, 🗓 events banana) + a search dropdown grouped into **Organizations** / **Events** sections, multi-select. Wired into Add modal (events staged in `_pendingEventIds`, applied to `event.contact_ids` on save), Edit modal (live toggle via existing `toggleEventLink`), the detail panel (new "Affiliations" section), and the contact table (column renamed Organization→Affiliation, renders org chips; events already show as name-adjacent 🗓/✓ badges).
- **Files:** `lib/schemas.js`, `lib/services.js`, `components/CRMManager.jsx`. `npm run build` passes clean. Not committed yet.
- **Follow-up:** MCP `create_or_update_contact` still takes single `org_id` (works, migrates on read) — add a multi-org param if explicit MCP control is wanted.

---

## 2026-06-03 — Donor campaign selector (synced from Givebutter)

App code change. Added a **Campaign** field to the donor segment, pulled from the live Givebutter campaign list. Builds on the same-day contact-segments work (still uncommitted).

- **New fields on `ContactSchema`:** `campaign` (title string) + hidden `campaign_id` (stable Givebutter id). Both in `lib/schemas.js`. Used `z.string()` for `campaign`, **not** a strict enum, deliberately: a campaign renamed/removed in Givebutter would otherwise fail validation and silently drop the contact (the silent-validation invariant). `campaign_id` survives a rename, so a future donor→campaign auto-sync has a stable key.
- **Sync model = synced static list** (user's choice over a live API route). `CAMPAIGN_OPTS` constant in `CRMManager.jsx` holds the 5 campaigns pulled via the `givebutter` MCP (`list_campaigns`), each with its `id`. The deployed browser app can't reach the MCP, so this is refreshed manually ("refresh the campaign list" → re-pull + update the constant). No new API route, no API key in the app env.
- **Campaigns synced (id):** Powered by Community (643783, unpublished), Support Sprout Society (634555), Sprout Society Membership (635382), Sprout Society Membership Scholarship (642585), Sprout Society x Designs that Donate (619527, event).
- **UI:** searchable `SearchSelect` dropdown (value = title) in both Add + Edit contact modals, shown **only when Bucket = Donor**. Selecting a campaign sets `campaign` + `campaign_id` together via a `campaignIdFor()` lookup. The id never shows in the UI; it's written to the `data` JSONB blob.
- **Files:** `lib/schemas.js`, `components/CRMManager.jsx`. `npm run build` passes clean. Not committed yet.

---

## 2026-06-03 — Contact segments: Community / Donors / Prospects tabs

First **app code change** in several sessions. Split the Contacts page into three in-page tabs (segments) over the single `sprout_contacts` table — no new tables, no DB migration.

- **Backend model:** new `segment` field on each contact (`"community" | "donor" | "prospect"`), stored in the `data` JSONB blob. Missing value reads as `"community"`, so all existing contacts auto-land in Community with zero migration. Added to **both** `lib/schemas.js` (`ContactSchema` enum, defaults to `community`) and the UI constants — the schemas-sync rule, or saves get silently dropped (the `sprout_society` lesson).
- **One table, three filtered tabs:** the Contacts view renders one list scoped by an active `segment` state. Tab row (Community | Donors | Prospects) with live per-bucket counts; sidebar still shows a single "Contacts" item. Decided against separate tables (would fork services/schemas/MCP/dashboard for no gain).
- **One bucket per contact, warn-don't-block:** Add + Edit modals both have a **Bucket** selector. On edit, moving a contact to a *different* bucket than where it started pops a confirm ("…currently in Community… moves them into Donors. Continue?"); cancel reverts, moving back to the original bucket doesn't warn. No hard constraint. Extended `ConfirmModal` with optional `title`/`confirmLabel`/`danger` (existing delete callers unaffected via defaults).
- **New contacts** default to the active tab's bucket; "+ Add" button and counts are bucket-aware.
- **Donor logic = manual label** (user's choice). `financial_relationship.has_given` is still present if auto-derivation from Givebutter giving is wanted later.
- **Files:** `lib/schemas.js`, `components/CRMManager.jsx`. `npm run build` passes clean. Not committed yet.
- **Follow-up:** MCP write tools (`create_or_update_contact`) and Import JSON don't set `segment` yet — those contacts default to Community. Add `segment` to the `mcp/server.js` inputSchemas if explicit MCP control is wanted.

---

## 2026-06-03 — Givebutter MCP connected + verified live

Connected the **Givebutter MCP** end to end (the audience/email-contact integration planned 2026-06-02). **No app code or data change** — MCP registration + config only.

- **Server:** community **johnnylinsf/givebutter-mcp** (65 tools, Bearer auth via `GIVEBUTTER_API_KEY`, stdio). Cloned outside the repo at `C:\Users\maxwe\mcp-servers\givebutter-mcp`, `npm install` + `npm run build` → `dist/index.js`. Not on npm, so `.mcp.json` points `node.exe` at the built entry (unlike our `npx -y` servers).
- **Config:** added `givebutter` key to `.mcp.json` (`node dist/index.js`, env `GIVEBUTTER_API_KEY` via `${...}` expansion — no secret in git) + added `givebutter` to this project's `enabledMcpjsonServers` in `~/.claude.json`.
- **Auth:** user had only a Givebutter **login**, not an API key — created one in the UI (Settings → Developers → API → New API key, `claude-code-crm`). Stored as a Windows User env var via `setx GIVEBUTTER_API_KEY` (same pattern as `DISCORD_TOKEN`); **full VS Code restart** to pick it up (setx-only-reaches-new-processes gotcha).
- **Verified live (both smoke tests pass):** `list_contacts` → **30 real contacts** (2 pages; donations, tags, subscription status, addresses). `list_messages` → empty (0 Engage sends yet, expected).
- **Data findings:** duplicate contacts present (Jodi Kaplan ×3, Danielle Karlik ×2) — dedupe before any sync. One contact tagged `DTD`. No `newsletter` tag or saved segment yet (UI-only, must be created once).
- **⚠️ Loose ends:** (1) API key was pasted in chat → rotate + re-`setx` to clean. (2) No send API confirmed in practice — Engage send stays manual.

---

## 2026-06-02 — Virtual Agency stood up + first employee (Communications Manager) + newsletter intake templates

Docs/scaffolding only, **no app/data change**. Mirrored the Composer's Compass `virtual-agency/` setup into the CRM repo and built the first AI employee.

- **New folder `virtual-agency/`** mirroring Compass's pattern (folder-based system-prompt "subagents," invoked via `claude --system-prompt …` or the Agent tool — **not** `.claude/agents/` files). Structure: `virtual-agency.md` (org doc) + `employees/Communications/{system-prompts,sprints,briefs}/`.
- **`virtual-agency.md`** — Sprout Society org doc: agent roster (Communications [first build], Grant Manager, CRM Manager, Social Media), Agile/PMBOK framework, shared-memory = the `sprout-crm` MCP, build order, Current State.
- **Communications Manager (first employee)** — owns the newsletter/outbound voice. `system-prompts/communications-manager-system-prompt_v1.md` + `communications-manager-jobDescription.md`. Grounded in the real newsletter stack: starts every roundup from `assemble_newsletter`, fills brackets in Sprout voice, stages drafts in Gmail (Max sends). Carries Max's writing rules + a Sprout warm/non-corporate voice section + a flag-don't-invent rule for thin CRM data.
- **Fill-in templates (the "info from me" the agent needs):** new `docs/newsletter/spotlight-template.md` (mirrors the existing `event-recap-template.md`; who → their thing → why now → human detail → paste-ready blurb, Pat Hopkins worked example). New per-issue intake form `virtual-agency/employees/Communications/briefs/_newsletter-intake-TEMPLATE.md` (recaps + spotlight + CTA + subject in one fillable doc) and a pre-filled `briefs/newsletter-2026-06.md` (CRM facts filled, only blurbs blank).
- **Agent wired to the intake:** session protocol now reads `briefs/newsletter-<month>.md` as the authoritative source for subjective copy; hands Max the template to fill if none exists. README + job description updated to list the two new templates.
- **CRM landscape pulled (for the June issue):** **zero events marked `completed`** (so `assemble_newsletter` returns no recaps) though several May events already happened (Show n Tell 5/19, Sprout Happy Hour 5/28, Community Coworking x3, Game Night 5/26); only true upcoming = Sprout n Tell 6/26. Decisions captured in the June brief: Monthly Roundup, spotlight = Pat Hopkins, CTA = become a member.

---

## 2026-06-02 — Sprout n Tell Vol. 1 recap (graphic blocks) in monthly roundup + Canva-limits finding

Docs only, **no app/data change**. Built the inaugural Sprout n Tell recap as HTML, then learned where Canva automation stops.

- **New files:** `docs/newsletter/SnTv1_monthly-roundup.html` (the deliverable — `01-monthly-roundup.html` with Sprout n Tell as the lead recap block) and `docs/newsletter/SnTv1_event-recap.html` (standalone, holds the IG caption). Source: `SnTv1_event-recap-template.md`.
- **Two user corrections shaped it:** (1) it's a **monthly roundup** with the recap as **one block**, not a standalone event newsletter; (2) the recap must be **graphic text blocks, not prose** — rebuilt as a card with a black title bar, a clean photo placeholder box, and four color-coded chip rows (🎤 Live Music / 🎧 DJ Sets / 🎨 Art / 📸 Photo Booth) + a bold cap line. Shoutouts treated as the highlights; photos deferred to placeholders.
- **Wrote fresh copy:** newsletter blurb (in the roundup) + IG caption (standalone file only).
- **⚠️ Canva MCP finding (the durable lesson):** no automated path gives a design that is **both pixel-exact and fully editable**. `import-design-from-url` imports **flat/non-editable**; `generate-design` is **AI-interpreted** (editable but not exact — user rejected all candidates); `perform-editing-operations` edits **only pre-existing elements** (can't draw new shapes). Verified end to end: pushed HTML to throwaway branch `canva-import-sntv1` → imported to Canva design `DAHLehCW_7A` (flat). **User moved to Claude design (claude.ai)** with HTML + screenshots + a structured brief instead.
- **Cleanup:** both recap files committed + pushed to **main** (commit `9bc1cfc`); throwaway branch `canva-import-sntv1` deleted local + remote. Flat Canva import `DAHLehCW_7A` left in the user's Canva account (harmless, delete via UI if wanted).

---

## 2026-06-02 — Givebutter ↔ Newsletter integration plan + setup doc

Planning/research session for connecting **Givebutter** (Sprout Society's email-contact system of record) to the CRM, with the **Newsletter** as the anchor use case. **No code/data/config change** — produced one doc: `docs/guides/givebutter-mcp-setup.md`.

- **Goal clarified across two passes:** not donor enrichment — the main function is the **Newsletter's email audience**. Send path = **Givebutter Engage** (replaces the "Copy HTML → Mailchimp" step); contact sync = **two-way, matched by email**.
- **⚠️ Hard API constraint confirmed against the spec:** Givebutter has **no send endpoint** — Engage email sending is **UI-only**. `Messages` is **read-only** (list/get sent history). **No Segments API** (segments are a UI feature on tags/filters). **Contacts + tags are fully writable** (create/update, add/remove/**sync tags**). So the API does the *audience* half; the *send* stays a human action in Engage. No workaround exists.
- **Chosen server:** community **[johnnylinsf/givebutter-mcp](https://github.com/johnnylinsf/givebutter-mcp)** — 65 tools, Bearer auth via `GIVEBUTTER_API_KEY`, stdio. **Not on npm** → needs `git clone` + `npm run build`, `.mcp.json` points `node` at `dist/index.js` (differs from our `npx -y` one-liners). Plan to clone outside the repo at `C:\Users\maxwe\mcp-servers\givebutter-mcp`.
- **Workflow designed (MCP orchestration, no app code):** CRM builds HTML → sync/tag audience CRM⇄Givebutter (preview before write, dedupe via `check_existing`, mirrors `/email-to-crm`) → paste HTML into Engage + send to a tag/segment → read Messages to confirm. Two-way conflict rule: email is the match key, CRM owns relationship fields, Givebutter owns contactability.
- **Blocked on the user creating an API key** (Settings → Developers → API → New API key; shown once). Then: `setx GIVEBUTTER_API_KEY` (full VS Code restart, not reload), clone+build, wire config + `enabledMcpjsonServers`.
- **Layer 2 (deferred):** in-app "Sync audience to Givebutter" button, `givebutter_contact_id`/email-status on `sprout_contacts`, scheduled/webhook sync.

---

## 2026-06-02 — Shared-drive sheets → Slack `#sprout-links` (first `slack` MCP use)

First real task on the new `slack` MCP: posted all 5 Google Sheets from the "Sprout Society Team" shared drive (`0AABHYS_tIU_6Uk9PVA`) as links into a new `#sprout-links` channel (`C0B7Y3GAPKK`). **No app/data change** — Drive→Slack orchestration only (`search_drive_files` mimeType filter → `conversations_add_message`).

- **Mapped the stealth Slack MCP's limits:** no file upload (`files.upload`), no channel create (`conversations.create`), no message delete. So "sheets as actual files" is impossible on browser-token auth — post Drive links instead; the user created `#sprout-links` by hand. Real uploads/channel-creation would need a bot-token Slack app.
- **Stale channel cache:** a just-created channel isn't in `channels_list` (roster cached at startup), but `conversations_add_message` resolves `#name` live and posts fine.
- **Link formatting:** default `content_type` is `text/markdown`, where Slack's `<url|label>` renders literally. Use markdown `[label](url)` or Block Kit `mrkdwn` `<url|label>` for clickable titled links (used Block Kit).
- User connected Slack's **official Google Drive app** (File Previews ON) so Drive links unfurl as rich cards. Decided **no Slack Workflows** needed — those are for unattended/scheduled automation; the MCP covers on-demand.

---

## 2026-06-02 — Discord MCP re-established + verified live

Restored the **`discord`** MCP and verified it end to end. At session start `.mcp.json` had **no `discord` entry** (only sprout-crm/supabase/google-workspace) and it was missing from `enabledMcpjsonServers` — despite an earlier same-day changelog entry. Re-added both, re-set `DISCORD_TOKEN`, and walked the full Developer Portal bot setup again. **No app/data change** — config only.

- **Re-added** `discord` to `.mcp.json` (`cmd /c npx -y mcp-discord`, token via `${DISCORD_TOKEN}`) and to the project's `enabledMcpjsonServers` in `~/.claude.json`.
- **Bot/server already existed** from earlier today: app "Russel Sprout" (#2412), guild "Sprout Society" `1511441473512669244`, #general `1511441476561801410`. Re-confirmed the 3 privileged intents + minimal-perm invite.
- **Confirmed the `setx` → full-restart flow works:** after fully quitting and reopening VS Code, the server auto-logged-in at startup and `discord_get_server_info` returned the live guild (5 members). A window *reload* alone left `${DISCORD_TOKEN}` blank (extension host reuses the old env) — and manual `discord_login` re-runs timed out / fought the auth-once-at-startup lifecycle.
- **⚠️ Token re-pasted in chat → still needs a Reset Token** + re-`setx` + full restart.

---

## 2026-06-02 — Discord MCP connected (real bot)

Registered a **`discord`** MCP server with Claude Code so Claude can read+write Discord. Created a Discord server + bot from scratch and verified live end to end (read #general, send, delete). **No app/data change** — config only.

- **Server:** barryyip0625 `mcp-discord` (npm) over stdio, launched `cmd /c npx -y mcp-discord` (same pattern as supabase/slack). 22 tools: read/send/edit/delete messages, threads, reactions, webhooks, roles, members, channels.
- **Registered in** project `.mcp.json` as **`discord`**, token via `${DISCORD_TOKEN}` expansion (no secret in git). Added `discord` to the project's `enabledMcpjsonServers` in `~/.claude.json`. Not a reserved name — loaded normally.
- **Auth — real Discord bot** (contrast with Slack's browser token): app "Russel Sprout" in the Discord Developer Portal, all 3 privileged gateway intents enabled (Message Content, Server Members, Presence), invited with minimal perms (no Administrator). Bot token stored as Windows User env var `DISCORD_TOKEN` via `setx`.
- **New server, not the Slack community:** the Sprout Society channels live in **Slack**; this Discord "Sprout Society" guild (`1511441473512669244`) was created fresh just to host the bot.
- **⚠️ `setx` only reaches new processes** — a window reload is NOT enough to pick up `DISCORD_TOKEN`; **fully quit and reopen VS Code**, then the bot auto-logs-in. Verified live after restart: `get_server_info` + `read_messages` + `send` + `delete_message`.
- **⚠️ Token was pasted in chat → should be reset** (Reset Token, re-`setx`, full restart).

---

## 2026-06-02 — Slack MCP connected (browser-token / stealth mode)

Registered a **`slack`** MCP server with Claude Code so Claude can read+write Slack. Verified live (`channels_list` returned the workspace). All 5 project MCP servers green. **No app/data change** — config only.

- **Server:** korotovsky `slack-mcp-server@latest` over `--transport stdio`, launched `cmd /c npx -y …` (same pattern as supabase/discord). 15 tools incl. search, channels, DMs, history. Posting enabled via `SLACK_MCP_ADD_MESSAGE_TOOL=true` (all channels; can be scoped to channel IDs or dropped for read-only).
- **Registered in** project `.mcp.json` as **`slack`**, env via `${SLACK_MCP_XOXC_TOKEN}` + `${SLACK_MCP_XOXD_TOKEN}` expansion (no secrets in git). Added `slack` to the project's `enabledMcpjsonServers` in `~/.claude.json`.
- **Auth — stealth/browser token (no Slack admin needed):** `xoxc` pulled from `localStorage.localConfig_v2` token (Console), `xoxd` from the `d` cookie (Application → Cookies, URL-encoded, stored verbatim). Both stored as **Windows User env vars** via `setx` (same mechanism as `SUPABASE_ACCESS_TOKEN`).
- **⚠️ Browser tokens expire** as Slack rotates the session — when Slack tools start failing auth, re-pull both and re-`setx`, then reload the window. The tradeoff for skipping an admin-approved Slack app.
- **⚠️ stdio binds no port** — `SLACK_MCP_PORT` is SSE/HTTP-only. "Connecting…" in `/mcp` after a reload is just npx cold-start, not a port conflict.
- Also noted: a `discord` MCP entry (`mcp-discord`, `${DISCORD_TOKEN}`) is present in `.mcp.json`.

---

## 2026-06-02 — Multi-account Google Workspace MCP (Gmail/Drive/Calendar/Docs/Sheets)

Stood up a new MCP server that holds **multiple @sproutsociety.org accounts at once**, read+write. Two accounts connected and verified live (maxperkins@, hello@).

- **Server:** Taylor Wilsdon's `workspace-mcp` (PyPI), installed persistently via `uv tool install --python 3.12 workspace-mcp` → fixed launcher at `C:\Users\maxwe\.local\bin\workspace-mcp.exe`. Persistent install chosen over `uvx`-at-spawn to remove the editor-launch cold-start/PATH fragility.
- **Registered in** project `.mcp.json` as **`google-workspace`**, args `--tools gmail drive calendar docs sheets`, env points at gitignored OAuth creds + `OAUTHLIB_INSECURE_TRANSPORT=1` + `WORKSPACE_MCP_PORT=8000`. Also added to the project's `enabledMcpjsonServers`.
- **OAuth:** Google Cloud project "Sprout Workspace MCP", **Web application** client, redirect `http://localhost:8000/oauth2callback`, consent screen **Internal**. Client secret stored gitignored at `C:\Users\maxwe\.google-workspace-mcp\client_secret.json` (outside repo).
- **Account model:** per-user OAuth (each teammate runs `start_google_auth` once, token caches per email). Not service-account/domain-wide delegation — Max is not a Workspace super-admin.
- **⚠️ The gotcha that cost an hour:** the server name **`workspace` is RESERVED** in Claude Code — an entry named `workspace` in `.mcp.json` is **silently dropped** on every load (the `/mcp` panel just omits it). Surfaced only via `claude mcp list` ("reserved MCP server name and was not loaded"). Renaming the key to `google-workspace` fixed it instantly. **Lesson:** when a server won't appear in `/mcp`, run `claude mcp list` first to see config-level warnings.
- Validated: Gmail search + Drive list both return live data for each account.

---

## 2026-06-02 — Picture tutorial: de-em-dashed, reworded MCP cards, trimmed Part 2 + glossary

Edited `docs/guides/getting-started-tutorial.html` only. **No code/data change** — docs only, not committed.

- **Removed every em-dash in the file** (title, CSS comments, all display copy, and the JS-generated `Card X of N` hint). Each was restructured into a colon, period, or comma per the no-em-dash rule — not swapped for a comma.
- **Reworded five "Ask Claude" / "From your inbox" carousel cards** to match new prompt/response copy:
  - **Inbox / Catch up:** "Give me a list of everyone who I've responded and not responded to in the last two weeks." → "I have created folders for both categories and placed the appropriate email chains in each one. Let me know if you'd like me to draft responses for any or all."
  - **Add a person:** "Add Alina from barnun happy hour. She's an artist interested in SnT." → "New contact created and suggested next action. Let me know if you'd like to add or change anything."
  - **Orgs / log a win:** "Barnun agreed to host a spring event. Create an event for this on 6/30. Suggest a checklist and add anyone associated with Barnun to the contact list." → "Event page created, and here is the link. I also added the Google Sheets associated with this event to the links section. Let me know if you'd like anything else."
  - **File an email thread (now newsletter):** "Draft a newsletter advertisement for the Barnun spring event." → "A draft is saved in Newsletter drafts on the app. Feel free to edit and send. Or ask me to send it at a scheduled time." (Card title still reads "File an email thread onto the right group" — flagged to user, retitle pending.)
  - **Events:** "Create a repeated Sprout n Tell event the fourth Friday of every month for the next 3 months." → "Done. Let me know if you want to add any specific checklist or contacts. Or I can create suggested checklists to start from."
  - Fixed typos along the way (Srpout→Sprout, youd→you'd, save→saved, lowercase i→I).
- **Deleted the entire "Part 2: Daily basics" section** (The 4 things you'll actually do, ① morning check, ② find a person, ③ log a conversation w/ Log Touchpoint screenshot, ④ follow-up reminder).
- **Deleted the "Reference / Word list, in plain English" glossary section** (incl. the "That's the whole app." closing note and Back-to-top link).

---

## 2026-06-01 — Tutorial decks: Gmail MCP woven into both guides

Documented how the newly-connected **Gmail MCP** interacts with the CRM tools, across the two HTML guides. **No code/data change** — docs only.

- **Getting-started picture tutorial** (`docs/guides/getting-started-tutorial.html`): added a 3rd carousel card — **"📧 From your inbox"** — to the 5 email-relevant screens (Dashboard, Contacts, Orgs, Events, Outreach). Each card's "behind the scenes" box shows the two-MCP handoff: **① Gmail reads** (`search_threads`/`get_thread`) → **② Sprout CRM writes** (`check_existing` + `add_touchpoint`/`create_or_update_contact`), with preview-before-save called out. Newsletter left at 2 cards (send-side, not an inbox read). Added cyan email-badge + `.stage` styles, a third nav dot per updated carousel, a dynamic `Card X of N` hint (replacing the hardcoded "of 2"), and an intro note explaining the three cards.
- **MCP tools & workflows deck** (`docs/guides/mcp-tools-and-workflows.html`): also updated earlier in the session before the picture tutorial was identified as the intended target — added Gmail tie-in lines to the 4 tool-family slides, a new "Gmail MCP — your inbox as a source" concept slide, a new "Email → CRM in one pass" workflow slide (Five → Six workflows), and an `/email-to-crm` cheat-sheet row.
- Not committed to git.

---

## 2026-06-01 — Drive sheets → contact enrichment pass (28 contacts)

Scanned the two Sprout Society Drive spreadsheets and merged new detail into existing CRM contacts. **No code change** — data-only, all writes through the `sprout-crm` MCP merge tool (`create_or_update_contact`).

- **Sheets read (read-only, not modified):** `Sprout Society - Check-In (Responses)` (pronouns, neighborhood/zip, how-heard, what-they-want, accessibility) and `Show N Tell - Interest Form (Responses)` (showcase details, guests, contact info).
- **Process:** pulled all 52 contacts, fetched full detail on the 36 matched records to read existing notes, then merged with `overwrite:true` on notes only (existing notes preserved, new lines appended — other scalars untouched). Matched on name/email.
- **28 contacts updated.** Beyond notes: filled **Greg Smith**'s empty email (`info@gregsmithgroup.com`) + phone, added **Alexandra Galvis**'s website (`alexandragalvis.com`), fixed **Michael Ne Jame**'s first-name spelling (`Micahel` → `Michael`).
- The 6/1 check-in cluster (`ind_mpvhkubv*`) had only stub notes — these gained the full check-in detail. Showcasers gained medium/format specifics (Aidan, Bob, Tim, Franklin, Rachel, Michael).
- **8 skipped** (Javey, Robert DePippo, Julia Rudy, Jim Wang, Caroline, Sefriyel, George Curran, Leah Ward Rankin) — sheet rows only confirmed data already present.
- Not committed to git.

---

## 2026-06-01 — `/email-to-crm` skill + first live email→CRM pass + new `sprout_society` type

First execution of the Email → CRM protocol end to end, plus the skill that wraps it and a schema change the run required.

- **Built the `/email-to-crm` skill** (`.claude/skills/email-to-crm/SKILL.md`) — condensed runbook of the protocol doc, scope as `$ARGUMENTS`. Updated `docs/guides/email-to-crm-protocol.md`'s closing section from "not built yet" to point at the skill (doc remains source of truth).
- **Live replied-to pass (last 14 days):** Gmail MCP now authenticated to `maxperkins@sproutsociety.org`. Two real human counterparties found (rest were automated weekly briefings to self). Previewed, then on confirmation: **created Danielle Kastenbaum** (`ind_danielle_kastenbaum`, co-founder Sprout Society, both emails, website, warm, `email_sourced`, 6/1 newsletter touchpoint) and **enriched existing Morgan Kuriloff** (`ind_mpvhkubvn2if` — added SB Nation title, 6/1 touchpoint). Net 52 → 53 contacts (Morgan already existed).
- **New relationship type `sprout_society`** (label "Sprout Society"), added in all four required places: Zod enum `lib/schemas.js`, `REL_TYPES` in `CRMManager.jsx`, the two tool input-schema enums in `mcp/server.js`, and `docs/CRM-db-schema.md` (also backfilled the previously-missing `attendee`). Required two window reloads (Zod + server.js are loaded once at MCP start).
- Not committed to git.

---

## 2026-06-01 — Standing convention: visual commit slide on every delivery

No code change. Established a workflow preference: after every commit+push, also deliver a single self-contained HTML slide that visually details what was committed/pushed (cards/badges/icons + commit hash/branch, not plain bullets). Each slide is **built fresh to adapt to the specific commit** — no reusable template. Saved to memory as `commit-slide-on-delivery.md`. Trigger is an actual commit+push, not every chat turn; slides go in `docs/deliveries/` or `docs/guides/` with the path called out in the reply.

---

## 2026-06-01 — Email → CRM protocol doc (Gmail MCP + sprout-crm MCP orchestration)

Wrote a manual-trigger workflow for pulling CRM data out of Gmail. Documentation only — **no code change** (no `server.js`, no app, no data layer).

- **New file:** `docs/guides/email-to-crm-protocol.md`.
- **Design decision (leads the doc):** the capability is orchestration between two already-connected MCPs — Gmail MCP reads (`search_threads`/`get_thread`/`list_labels`), Claude parses + dedupes, the existing `sprout-crm` MCP writes. Deliberately **no Gmail reading built into `server.js`** — that would add OAuth + a second auth surface to a stable 14-tool server for no functional gain. Doc states this so a future session won't "fix" it by adding server code.
- **Four manual scopes**, each prompt → Gmail query → `check_existing` dedupe → preview → write: replied-to (`from:me newer_than:30d`), named person/thread, event-anchored (resolve `evt_` via `list_events`), label/date window (`label:` needs the ID from `list_labels`).
- **Seven safety rules:** preview-before-write + wait for confirm, dedupe first, bulk-exclusion at the query layer, write-through-tools-never-raw-SQL, `YYYY-MM-DD` dates. Field-mapping cheat sheet built from the live tool schemas. Honest gap: no dedicated event↔contact RSVP write tool, so RSVPs log as touchpoints + flag for manual linkage.
- Not committed to git.

---

## 2026-06-01 — Tutorial carousels: screenshot + "Ask Claude" MCP diagram per screen

Converted each of the 6 screen sections in `docs/guides/getting-started-tutorial.html` into a 2-card carousel. No app code or data-layer change.

- **Card 1** = the existing annotated screenshot (sticky-note drag-to-arrange still works). **Card 2** = an "Ask Claude" diagram showing the plain-English flow: *You type* (natural-language prompt) → *Behind the scenes* (the real MCP tool names that run) → *You get back* (the result).
- **Per-screen MCP examples** use real tools: Dashboard (`get_relationship_health` + `list_upcoming_actions`), Contacts (`create_or_update_contact` + `set_next_action`), Orgs (`add_touchpoint` + `update_relationship_status`), Events (`list_events`), Newsletter (`assemble_newsletter`), Outreach (`search_contacts` + `get_contact_detail`).
- **Navigation:** big circular black side arrows (fuchsia on hover, inset over the image edges), stretch-pill dot indicators, a live "Card 1/2 of 2" hint, and 45px touch-swipe support.
- **Diagram layout (after iteration):** vertical stack with down-arrows; size hierarchy flipped so the two ends dominate — *You type* 46px Caveat, *You get back* 30px bold, *Behind the scenes* de-emphasized (small dimmed tool chips). Shared `.mcp-flow` CSS so all six slides update together.
- Not committed to git.

---

## 2026-06-01 — Beginner picture tutorial (annotated sticky-note walkthrough)

Built a self-contained, non-technical "first-time user" tour of the app with real screenshots and hand-drawn-style sticky-note callouts. No app code or data-layer change.

- **New file:** `docs/guides/getting-started-tutorial.html`. Real screenshots captured by driving the live app with Playwright (added as a dev dependency), at 2× scale.
- **Design:** brand palette + Lato/Caveat fonts; each screenshot is a full-width frame with colored sticky notes (tape + number badge + slight rotation) placed on the relevant elements. Includes a **drag-to-arrange** mode ("✏️ Arrange notes" toolbar) that saves note positions to `localStorage`, with Reset + Copy-layout.
- **Slides (after iteration):** 1 Dashboard · 2 Contacts (merged list+detail: column labels over the dimmed list with Alexandra Galvis opened) · 3 Organizations (Barnun edit modal, Show-more expanded) · 4 Events (real 5/19 Show n Tell detail) · 5 Newsletter (fill-in-the-blanks editor + live preview) · 6 Outreach Log · then Daily basics (4 tasks, incl. the Log Touchpoint modal) · Word list. Import & Settings slide dropped per request.
- User has since started extending it into a **carousel** (each screen → screenshot slide + an "ask Claude" diagram slide); CSS for that is in the file.
- Not committed to git.

---

## 2026-06-01 — Added the official Supabase MCP server

Registered the official Supabase MCP (`@supabase/mcp-server-supabase`) with Claude Code for direct SQL / schema access, alongside the existing `sprout-crm` MCP. No app code or data-layer change.

- **`.mcp.json`:** new `supabase` server — `cmd /c npx -y @supabase/mcp-server-supabase@latest --project-ref=ixdnmjchvjzytyhmripc --access-token=${SUPABASE_ACCESS_TOKEN}`. Scoped to the project ref so it can't reach other Supabase projects; no secret committed (env-var expansion, per the global rule).
- **Auth:** Supabase Personal Access Token (PAT, `sbp_`), not the service-role key (the MCP uses the management API). Stored in the `SUPABASE_ACCESS_TOKEN` Windows user env var. First PAT was rotated after it briefly appeared in a screenshot; the live one is the replacement.
- **Verified** `list_tables` — all `sprout_*` tables visible (`sprout_contacts` 52, `sprout_orgs` 7, `sprout_events` 7, `sprout_newsletters` 0, `sprout_profile` 1). Reconfirmed shared-project debt with the social/QR/grant tools.
- **Decision: do not create `sprout_posts`.** `PostSchema.platform` is `["ig","nl"]` — Instagram (out-of-scope separate tool) + newsletter (superseded by `sprout_newsletters`). The dead `PostSchema` + save path should be removed rather than filled.

---

## 2026-06-01 — How-to slide deck: MCP tools & workflows

Built a self-contained HTML slide deck explaining the 14 MCP tools and the optimized everyday workflows, written for someone starting from zero on the CRM. No code or data-layer change.

- **New file:** `docs/guides/mcp-tools-and-workflows.html` (new `docs/guides/` folder for how-to / reference material).
- **17 slides:** what the CRM is → what an MCP tool is → the 14 tools by family (Read 5 / Write 4 / Create 2 / Research 3) → vocabulary (relationship ladder, cadence/next-action, readable IDs) → five workflows (morning health check, log interaction + follow-up, research → scaffold, bulk sheet merge, newsletter assembly) → rules of thumb → "say this → get that" cheat sheet.
- **Styling:** brand palette + Lato pulled from the app's `STYLES`/`C` constants; arrow-key/space navigation, progress bar, slide counter. Pure HTML/CSS/JS, opens in any browser.
- Not committed to git.

---

## 2026-06-01 — In-app Newsletter page (store + fill-in-the-blanks editor)

Built a Newsletter view in the app so past, current, and future issues live in the CRM with a workspace editor — not just as static template files driven by the MCP. Effort was medium (pattern-following CRUD + one new view); build passes clean.

**New `lib/newsletter.js` — shared template engine.** Ported the `assemble_newsletter` fill logic out of the MCP server's Node/`fs` context so the browser can render templates. Holds both templates as JS strings (monthly-roundup, quick-hit), `buildNewsletter()` (CRM auto-fill of recap + upcoming-event blocks → extract remaining `[brackets]` → substitute the user's copy; empty fields keep their bracket visible), `extractPlaceholders`, `esc`, `defaultMonthYear`, and exported `TEMPLATES` metadata. The MCP's own `assemble_newsletter` was left untouched (still reads its template files) to avoid risk; the engine is now importable there later for one source of truth.

**Data layer.** `NewsletterSchema` + `validateNewsletter` (`lib/schemas.js`); `fetchNewsletters` / `saveNewsletters` / `deleteNewsletterById` (`lib/services.js`) following the bridge-merge pattern (SQL columns `subject`/`status`/`send_date` promoted, full object in `data`). Fetch returns `[]` gracefully when the table is absent (`42P01`/`PGRST205`), so the view loads regardless. New table `sprout_newsletters` (id `nl_`-prefixed); DDL documented in `docs/CRM-db-schema.md` and **created in the `sprout-grant-tool` Supabase project** (`ixdnmjchvjzytyhmripc`).

**`NewsletterView` + `NewsletterEditor` (`components/CRMManager.jsx`).** List grouped into Drafts / Scheduled / Sent (past, current, future). New → template picker → editor: left form (subject, status, send date, month, recap/upcoming caps, spotlight contact) + a live `<iframe srcDoc>` preview on the right. Every remaining `[placeholder]` renders as a labeled textarea ("fill in the blanks"). Monthly-roundup auto-pulls recaps (completed events with a `recap`) and upcoming events from live CRM data. "Copy HTML" → paste into Mailchimp; status is a manual label (no real send), and the 📰 nav item sits between Events and Outreach. Wired into `loadAll`, state, and save/delete handlers in the main component.

**Note on shared Supabase project:** confirmed the CRM and its MCP both point at `ixdnmjchvjzytyhmripc` = the `sprout-grant-tool` project. Multiple tools are co-located there, separated only by the `sprout_` table prefix. A future migration to a per-tool project is just swapping the two env files (`.env.local`, `mcp/.env`) and recreating the `sprout_*` tables — no app code changes, since all DB access goes through `lib/services.js`.

---

## 2026-06-01 — Event contact list shows relationship type

`ContactRow` in the event detail view (`components/CRMManager.jsx`) now renders each linked contact's relationship type(s) as `type-tag` chips under the name (e.g. Music, Attendee, Partner), reading `relationship_types` with a fallback to the legacy `relationship_type` string. Matches the styling already used in the contact table and detail panel. Falls back to `c.title` only when a contact has no types set. Used by both the contacts strip and the "Show all" modal, since both render through `ContactRow`.

---

## 2026-06-01 — MCP Phase 4: creation/merge, research scaffolding, newsletter assembly

Extended the MCP from 9 → 14 tools across the three threads requested: record creation + research-driven merge, research-brief scaffolding, and newsletter generation from CRM data. Added a `recap` field to events end to end. Every new tool was live-tested over stdio with throwaway records, then cleaned up (no test residue left in Supabase).

**4a — creation + merge (`mcp/server.js`).** Added `create_or_update_contact` and `create_or_update_org`. They generate human-readable ids from the name (`ind_first_last` / `org_name`) on create, or merge into an existing record when an explicit `id` is passed. Merge is fill-empty by default — scalar fields only fill blanks unless `overwrite:true`, touchpoints append (deduped by date+summary), and `relationship_types` union — so a later, thinner research pass never clobbers verified data. Omitting the id on a name collision is rejected to prevent duplicates. Both honor the next-action dual-field rule and validate via the app's Zod (`validateContact`/`validateOrg`). New helpers: `slugify`, `fillScalar`, `mergeTouchpoints`, `unionArr`; core create/merge logic extracted into `applyContactInput`/`applyOrgInput` so the tools and `scaffold_from_research` share one path.

**4b — research scaffolding.** `check_existing` (Phase C dedupe — searches contacts AND orgs by name fragment or Instagram handle) and `scaffold_from_research` (lands a full Phase G brief: org created/merged first, then each individual with `org_id` auto-linked; per-record failures reported, not fatal to the batch). This gives `CRM Research Protocol.md` a write path into the CRM.

**4c — newsletter from the CRM.** Added `recap` to `EventSchema` (`lib/schemas.js`), the event edit modal overview tab and `BLANK_EVENT` (`components/CRMManager.jsx`). New `assemble_newsletter` MCP tool fills `docs/newsletter/01-monthly-roundup.html` from live data: recap blocks from completed events that have a recap blurb, upcoming-event blocks (rotating brand accents + date pills), footer/site from the org profile, and an optional spotlight name from a chosen contact. Returns a JSON summary (events pulled + remaining `[BRACKETS]`) followed by the assembled HTML; subjective copy (intro, spotlight blurb) stays bracketed for a human.

**Docs synced:** `CLAUDE.md` (Current State, MCP tool tables 5→14, Files), `mcp/README.md` (new tool tables).

**Verified + merged:** reloaded the VS Code window; all 14 tools confirmed live in-client (`check_existing` returned real data). Merged via PR #1 (merge commit `9d845fb`) into `main`; the additive `recap` field is now on the production Vercel site (defaults to `""`, no data migration). The relationship-type-chips change rode along in the same commit.

---

## 2026-06-01 — Newsletter templates + spreadsheet contact merge

Built an automated, low-effort newsletter system and a reusable spreadsheet-merge path, then ran the first real merge from Google Sheets.

**Newsletter templates** (`docs/newsletter/`). `01-monthly-roundup.html` — the main monthly send: thank-you + event recaps → upcoming events → membership CTA → member spotlight. `02-quick-hit.html` — short between-issues send (one recap, one event, one CTA). `event-recap-template.md` — a 2-minute recap form whose bottom "newsletter blurb" drops straight into the roundup. `README.md` — Mailchimp fill-in workflow (replicate + swap brackets) with a Gmail-BCC fallback. All 600px, table-based, inline-styled, brand palette (cyan/fuchsia/acid/banana on near-black). Membership block leads with the **scholarship / pay-it-forward** story: primary CTA = scholarship Google Form, secondary CTA = `https://givebutter.com/sproutmembership` (found in the Drive Calendar sheet).

**Spreadsheet merge UI** (`components/CRMManager.jsx`, `ImportView`). Added a "Merge spreadsheet" mode: paste tab/CSV copied from Google Sheets, auto-detect columns (email/first/last/phone/instagram/notes), dedupe by email, **fill-blanks-only** merge — new people added as `warm`, existing records never overwritten. Added an "Export newsletter list (CSV)" button: contacts with an email → Mailchimp-ready `First Name, Last Name, Email`. New module-level helpers `parseDelimited`, `detectSheetFields`, `buildSheetPlan`, `downloadNewsletterCsv`. `npm run build` passes.

**First Drive merge executed.** Connected the Claude-side Google Drive MCP to the account that can see two Google Form response sheets (Check-In Responses + Show N Tell Interest, owned by `danielle@sproutsociety.org`). Merged with email-first, name-fallback matching to avoid duplicating people already in the CRM without emails (used the match to backfill their missing emails instead). **Result: 38 → 52 contacts** — 14 new (warm), 9 enriched (phones, last names, one email, notes), 13 unchanged, 0 duplicates. 44 contacts now carry an email. Dry-run-then-write via a throwaway script (removed after).

**Deferred:** scheduled weekly auto-sync of the two Form sheets; in-app Drive button (needs Google OAuth in the Next.js app — only worth it for non-Claude self-serve).

---

## 2026-06-01 — MCP wired into Claude Code + read/write tools (Phases 1–3)

Executed all three phases of the MCP readiness/extension plan.

**Phase 1 — wire + unblock.** New `sb_secret_` key already in gitignored `mcp/.env`. Changed `mcp/server.js` to load that file by explicit path (`config({ path: join(__dirname, ".env") })`) instead of `import "dotenv/config"`, and consolidated the duplicate inner `__dirname` in the protocol-resource handler into one module-level definition. Added repo-root `.mcp.json` registering `sprout-crm` with Claude Code (full node.exe path, command + args only, no secret). Live JSON-RPC test confirmed `get_relationship_health` returns real data (52 contacts) — the legacy-key blocker is cleared.

**Phase 2 — verify + sync docs.** Tested all 5 read tools + 2 resources live; every one returned real payloads. Fixed doc drift in `CLAUDE.md` and `mcp/README.md`: full tool list, and setup docs switched from Claude Desktop to Claude Code `.mcp.json` wiring.

**Phase 3 — extend.** Aligned `mcp/package.json` to `zod@^3.23.8` (reinstall deduped mcp's zod v4.4.3 → 3.25.76, matching root). `server.js` now imports `validateContact`/`validateOrg` from `../lib/schemas.js` (not `services.js`) and adds `upsertContact`/`upsertOrg` helpers mirroring `saveContacts` promotion logic. Added 4 write tools — `add_touchpoint`, `set_next_action`, `complete_action`, `update_relationship_status` (9 tools total). Verified a sequential round-trip on a throwaway contact: touchpoints persist, the next-action dual-field rule holds (flat fields + `next_actions[]` written together), promoted `next_action_date` auto-advances on completion, and an invalid status enum is rejected with the Zod error rather than silently corrupting the row.

**Still pending:** reload the VS Code window so Claude Code loads `.mcp.json` and surfaces the 9 tools in-client (all tests invoked the server directly).

---

## 2026-06-01 — MCP audit + readiness/extension plan

Audited the MCP server and automation surface. **Blocker found:** the MCP's `SUPABASE_SERVICE_ROLE_KEY` in the Claude Desktop config is a legacy Supabase JWT that has been disabled — every tool returns `Error: Legacy API keys are disabled` (confirmed via live JSON-RPC test + direct REST 401). The web app's anon key already migrated to the new `sb_publishable_` format; the MCP key was missed. Fix requires minting a new `sb_secret_` key in the Supabase dashboard and swapping it into the config.

Also found doc drift: `mcp/server.js` actually exposes **5 tools** (`get_relationship_health`, `search_contacts`, `get_contact_detail`, `list_upcoming_actions`, `list_events`) + **2 resources** (`sprout://profile`, `sprout://crm-protocol`), not the 2 tools the docs claimed.

Wrote `docs/MCP-readiness-and-extension-plan.md` — three phases: swap the dead key, verify tools + sync docs, then add write tools (`add_touchpoint`, `set_next_action`, `complete_action`, `update_relationship_status`) reusing `lib/schemas.js` Zod validation (requires aligning `mcp/package.json` to `zod@^3.23.8`). No code changes this session — planning + audit only.

---

## 2026-05-28 — Memory system setup

Created `CLAUDE.md` and `CHANGELOG.md` for persistent session context. Current State moved to top of CLAUDE.md. Global `CLAUDE.md` updated to point Sprout CRM Next at these files. No code changes.

---

## [Session unknown] 2026-05-28 — CLAUDE.md created (superseded above)

Created `CLAUDE.md` and `CHANGELOG.md` to establish a persistent memory system matching the Composer's Compass pattern. Synthesized from existing memory files, git history, and codebase review. No code changes.

---

## [Session ~12] 2026-05-20 — CRM Research Protocol + MCP server

Added `CRM Research Protocol.md` (v1.1) — 7-phase research protocol (Phases A–G) for building records before outreach. Includes the Instagram Relationship-Building Protocol (Stages 1–4) with engagement sequence guidance. Added `mcp/server.js` — MCP server exposing live Supabase data to Claude Desktop via stdio. Tools: `get_relationship_health`, `search_contacts`.

---

## [Session ~11] 2026-05-23 — Dashboard next-action fixes + edit save

**Bug: dashboard next-action fallback.** Fixed `DashboardView` to fall back to `next_action`/`next_action_date` only when there are no *active* (non-completed, dated) `next_actions[]` entries. Previous check `!actions.length` blocked fallback when any completed entries existed; fixed to `!activeActions.length`.

**Bug: saveDashEdit.** `saveDashEdit` was defined as `(updated) => ...` and called as `onClick={onSave}` — so `updated` received the click event. Dashboard edits silently did nothing. Fixed to read `dashEditing` from closure.

**Sync: saveNewAction and addTp.** Both code paths now write to `next_actions[]` in addition to the legacy `next_action`/`next_action_date` fields. Dual-field invariant now enforced across all code paths.

---

## [Session ~10] 2026-05-20 — Contact filter update

Added/refined contact filtering in `ContactsView` — filter bar supports name search, relationship status, and relationship type filters.

---

## [Session ~9] 2026-05-15 — Events MVP v2

Added `EventsView` and `EventSchema`. Events support: name, date, status, location, description, contact RSVP (contact_ids / confirmed_ids), tags, links, checklist, next_actions, notes. Contact ↔ Event join is client-side via `contact_ids[]` in the event JSONB blob. No FK constraint. Bidirectional sync via contact edit modal events tab.

---

## [Session ~8] 2026-05-10 — DB schema doc v1.1

Corrected `docs/CRM-db-schema.md` to match live `schemas.js` and `CRMManager.jsx`. Added `attendee` to the `relationship_types` enum in contacts. Documented `next_actions_log` as a passthrough (not in Zod schema). Added full Events table schema.

---

## [Session ~7] 2026-05-05 — MVP v1 stress test

Stress-tested MVP v1 with real data. Fixed edge cases in the merge pattern and Zod validation. Established the schemas-sync rule after silent-skip bugs were traced to Zod enum mismatches.

---

## [Session ~6] 2026-04-28 — MVP v1

Initial working version with Supabase backend. Contacts (individuals), organizations, profile. `lib/services.js` pattern established. `lib/schemas.js` Zod validation layer added. Dashboard, ContactsView, OrgsView, ImportView, SettingsView all functional.
