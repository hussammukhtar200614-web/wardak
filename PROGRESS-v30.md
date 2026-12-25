# Wardak retention suite: progress log

Last published: see Done log. Live at https://hussammukhtar200614-web.github.io/wardak/

## Rules that always apply
- Keep every storage key: localStorage `hifz-planner-v1`, `ward-noaudio`, `ward-audiosrc`; IndexedDB `hifz-audio`, `ward-cache`; Cache Storage `hifz-audio`, `ward-shell-*`. Add new data only as new fields inside `S`. `clean()` must accept old backups.
- Bump `VERSION` in sw.js and add a README section with each release.
- One patch script per phase, kept in the scratchpad (patch_vNN.py), plus an e2e test (e2eNN.js, puppeteer-core, `python -m http.server 8765`, use http://localhost:8765).
- Commit as hussammukhtar200614-web with the noreply email, then push. Pages deploys from main.
- UI rules from the v28 spec: buttons stay on one line, tinted shadows, svh, focus ring visible, no sideways scroll at 320px, en and ar.

## What already exists (audit)
- **Statuses:** `S.marks` and `S.parts` (page ranges), `setMark` / `setPart` / `setJuz`, `LABEL`, `picker()`, `statSheetHTML`. Each mark is `{st, since, at}`.
- **Slips:** `S.slips[id] = {c, d, iv, due, p, k:{f,m,t}}`. KINDS: f = Forgot, m = Mixed up, t = Haraka. Healed by STEPS spacing in `keepSlips()`. `S.rec["sN"]` holds the last 8 sessions per surah: `{d, p, f, m, t}`.
- **Reader:**
  - `openReader(o)`, with `reader = {list, shown, slips, recited, peek, cue, sim, mark, check, tath, cont, read, mushaf}`.
  - `summaryHTML()` and `suggestion()` (the existing end-of-recital card) appear when `left == 0`.
  - `reveal` setting: "word" or ayah. `cueText()` shows first letters.
- **Mutashabihat:** there is no stored dataset. `similar(n, a)` computes them live from the word index (`buildIndex`, `IX`) as longest shared runs. `TWIN` / `queueTwins` / `runTwins` give the twin flag per ayah. `similarHTML` / `diffIdx` / `hiWords` render word differences.
- **Boundaries:**
  - `RUB[240]` is `[surah, ayah, pos]`. `JPOS` / `JEND` / `juzAt`.
  - `SEGS` / `SEGP` are surah-per-page segments. `pagesOf(r)` and `goPage(k)` handle reader pages.
  - mushaf.json has 604 pages and lines.
- **Scheduler:**
  - `quotas()` and `plan(ptr, credit)` handle the new/hard/need/solid tracks on a daily page budget (`settings.pages`).
  - `nextItem()` / `startSession()` / `reciteItem()`.
  - `contTest()` / `pickTest()` already do a weighted random "continue from here" test.
- **Audio:**
  - `player` and the mini player: `playList` / `playAt` / `audioFail`.
  - `SPEEDS = [.75, 1, 1.25]`, using `playbackRate = settings.speed`. `REPS = [1, 3, 5, 0]`. A–B loop. `mediaSync()` for Media Session.

## Phases
- [ ] **Phase 1 (v30): check-in prompt and slip log.**
  - End-of-surah/juz detection in the reader and Mushaf, and in Wird items.
  - A sheet with 3 one-line buttons, a pre-suggestion, and Skip remembered per session.
  - Open it from the header chip and the index rows.
  - `lastReviewedAt`.
  - Add hesitation kind `h` (تردد). Labels: خطأ = f/t, تردد = h, متشابه = m.
  - Heatmap of juz, surah and page slips in the Me/Progress tab.
- [~] **Phase 2: khatmah cycle.** The core cycle shipped in v30 (`S.khatma`, `cyStat`/`cyList`, a تثبيت share on top). Still to do: the page-edge and rub' transition drill.
  - 7/10/15/30-day cycle in `settings.cycle`; `S.khatma = {start, done:[pages]}`.
  - Today's portion = remaining pages / remaining days, with no overdue pile-up.
  - تثبيت items added on top.
  - Page-edge and rub' transition drill.
- [ ] **Phase 3 (v32): mutashabihat.**
  - Flash drill: show a stem, pick the surah, then see the word differences.
  - Danger-zone margin dots in the reader/Mushaf (TWIN), opening a side-by-side sheet that keeps the page position.
- [ ] **Phase 4 (v33): salah tools.**
  - Salah-set builder (`S.salah` sets of rak'ah pairs, estimated time, rehearse in order).
  - Ikhtibar random jump (scope: all / juz range / surah range / تثبيت only), reciting until the next rub' or page.
  - First-word scaffold mode (`reveal: "first"`).
- [ ] **Phase 5 (v34): audio.**
  - Echo mode (a pause after each ayah, proportional to its duration × factor).
  - Speeds 1–2× with `preservesPitch`, and Media Session seek/skip.

## Done log
(append: phase, version, commit, test result)
- **v30:** strength setup (3 levels; juz/surah grid with 4 states), start-point picker, khatmah cycle core, reset dialog (full and cycle only). Tests: e2e8 all pass; e2e7 and e2e5 pass. The next phases are renumbered: Phase 1 (check-in prompt and slip log) becomes v31, and so on.
- **v31:** setup polish (auto-advance, one-row stepper, searchable surah picker, status brush with drag, surah names and search, bulk helpers, summary). e2e9: 63 checks pass. 
- **v32:** two-page mushaf spread on wide screens (spOn/spOf/pgStep). spread.js all pass; e2e9, e2e7 and e2e5 pass. Next: Phase 1 (check-in prompt and slip log).
- **v33:** whole-Quran mushaf reader, single/spread toggle, go-to panel, hizb header and gold ۞/۩, weak-ayah mark with reason (r: m/o/w/j), note and lr in S.slips, hide mode (maskRun/maskStep), Today's review dialog (queueHTML), warm night theme (data-warm), manifest rtl. e2e10 (65 checks) all pass; e2e9, spread, e2e7, e2e5 pass. Phase 3's mutashabihat comparison now has "Go to it" jumps. Next: Phase 1 (check-in prompt and slip heatmap).
- **v34:** mushaf fits the viewport (--hs, round() column), bottom bar navHTML (contents / prev / count / next / review) + side arrows, spread from 1024px, Contents dialog (tocHTML/tocRows/tocGo). e2e11 all pass; e2e10, e2e9, spread, e2e7, e2e5 pass. Next: Phase 1 (check-in prompt and slip heatmap).
- **v35:** mutashabihat.json (tools/build_mutashabihat.mjs: 3,264 pairs, category c/r/e, kind, hunks, marks), MUT/loadMut/mutList/mutNote/diffHTML/mutHTML, indigo --mut colour, reader ≈ toggle, S.mnotes personal notes (clean + backup), Wird reader uses the mushaf fit and bottom bar (#reader.mf.wird, navHTML wird slots, --ab measured). e2e12 all pass; e2e11, e2e10, e2e9, spread, e2e7, e2e5 pass. Phase 3's comparison and danger-zone parts are now done (the flash drill is still open). Next: strength levels (really weak tier).
- **v36:** strength levels Strong/Medium/Weak/Really weak (vweak in S.conf with r = last recited; trackOf → hard; plan gives vweak daily, first, capped at max(2, settings.hard), never duplicated, cycle-safe), toggle fixes (reader starts from the saved level, saves on tap, tap again clears; sheet ctxPart), Today's review vweak section, Review → Weak filters (wkF), plum --vw badge on items, chunks and the mushaf page header. e2e13 all pass; e2e12, e2e11, e2e10, e2e9, spread, e2e7, e2e5, e2e pass. Next: Phase 1 (check-in prompt and slip heatmap).
- **v37:** reciters: shatri added (ASRC: EA, QC Shatri/mp3, IN ar.shaatree, MR), husr and minsh relabelled with (مرتّل) in full names, short names (RECITERS[k][3/4]) for rname and the mini player picker, minsh + IN ar.minshawi. e2e14 (real playback, fallback, blocked, offline) all pass; e2e13, e2e12, e2e11, e2e10, e2e7, e2e5 pass.
- **v38:** unified status picker (PICK + m6, vweak via setSt/confRange, guarded Clear with armed/arm, deferred redraw), setup grid vweak brush + touch Paint mode (COARSE, pan-y), surah picker → #spk sheet (surPick/spkHTML/spkOpen, arrow keys), letter-level mut diff (glyphs/wsim/hpairs/wdiff, tags), axe clean light+night. e2e15 all pass; e2e, e2e5, e2e7, e2e9–e2e14, spread pass (e2e5/9/10 updated for the sheet).
- **v39:** wird browse (isWird/browseFrom/backToWird/wirdBack, pgStep/goPage/navEnd beyond the list, openPage while loading, ↩ pill + wdb badge, Contents in wird), page map (pageSt/juzSurs/.jsur/.ss notches, mapBy surah bars, mapPop popover pinned on click + hover intent), mutashabihat mode (S.settings.mutHL default off, r.mm compact .msheet drawer, empty state), reciter <select> always in the player top row, --rfp so the player clears the reader bar. e2e16 all pass (x3); e2e, e2e5, e2e7, e2e9–e2e15, spread pass (e2e12/14/15 updated for the new defaults); axe clean light+night.
- **v40:** compact mutashabihat drawer (hasMut gates the drawer, ≈ button and weak-list link; mutHTML cards = .mref jump + .ayt with whole-word mark.df amber #fef3c7/#b45309 + optional .mwhy from mutWhy + input.mnote); removed letter-level diff (glyphs/wsim/hpairs/wdiff), tags, badges, side-by-side, context, empty state. e2e17 all pass; e2e, e2e5, e2e7, e2e9–e2e16, spread pass (e2e/e2e12/e2e15/e2e16 updated); axe clean light+night.
- **v41:** today's ticks, added surahs and goal dates survive a reload (TODAYV shared by clean and ensureToday; sabaq, goal and today's items accept surahs 1–114). Reload test: 10 checks, 5 failed before the fix, all pass after. The older e2e scripts are not in the repo and were not rerun.
- **v42:** Today and reader redesign (docs/superpowers/specs/2026-12-25-today-and-reader-design.md). dayGroups() is the one source for order, rail, rows, count and next step; "weak" and "recent" are extra ticks in S.today.checked that logDay ignores. Reader extras moved to moreHTML (r.more); headSeg picks the surah being recited on shared pages. Header is one line; language and theme are in Me. Unused v41 CSS removed. Note: #view *{min-width:0} outranks class rules, so min-widths inside #view need the #view prefix. Tests: 41 checks pass (en+ar at 320, 375 and 1280 px). Not run: older e2e scripts, axe, real phones, live partner session.
