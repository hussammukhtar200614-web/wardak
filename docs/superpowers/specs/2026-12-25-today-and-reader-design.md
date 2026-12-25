# v42: calmer Today screen and reader

Approved from the clickable mockups on 2026-12-25 ("Build both").

## Why
Today ran to more than three phone screens and repeated a surah once per part. The Start button opened new hifz while a tile said to do tathbit first. The reader's bottom bar did not fit a phone.

## Goals
- Today: one row per surah, about one phone screen, one obvious next step.
- Reader: every control reachable at 320px, more room for the page.

## Not changing
Colours, fonts, the mushaf page, how the daily plan is worked out, saved data, and the other tabs. No feature is removed; some move behind a tap.

## Approaches
1. **Patch the existing cards** (smaller tiles, less padding). Cheapest, but still one row per part.
2. **One grouped list with a wird rail.** Chosen: shortest screen, and the order is visible.
3. **One step at a time, no list.** Focused, but hides the day and makes ticking several parts slow.

## Today
- **Order everywhere** (rail, list, Continue): weak ayat, tathbit, new hifz, recent review, newly memorized, needs revision, revised.
- **Count:** weak ayat and recent review now count towards the day. They are ticks of their own (`"weak"`, `"recent"` in `S.today.checked`), never added to pages logged. Clearing the last due weak ayah ticks `"weak"`.
- **Rail:** one segment per part, width by pages, colour by status, filled when ticked, taller for the next one.
- **Row:** name, status and pages, Recite, tick box. Several parts of one surah fold into a row with a count. Tapping a name opens the surah sheet as before.
- **New hifz row** opens to the page preview, parts strip, progress and note.
- **Below the list:** add a surah, pace (opens the three choices), Finish, tick all, then notices.
- **Header:** one line on every tab: وردك, search, settings. Language and theme are in Me → Look and language. The language button stays during first setup.

## Reader
- **Top:** close, surah and status, two-page toggle on wide screens. The page number is only in the bottom bar.
- **Bottom row 1:** Contents, previous, page, next, More. The "back to your wird" pill joins it while browsing.
- **Bottom row 2:** the current actions. Play sits beside Finish.
- **More:** similar verses, first letters, text size, reciter, status, focus mode, and today's review in the mushaf.

## Plan
1. Today: `dayGroups` / `dayItems` as the one source for order, count, rail, list and next step; `weakTick`; new `todayView`; header.
2. Reader: `navHTML`, top bar, `moreHTML`, Escape and tap closing.
3. Remove styles nothing uses any more.
4. Test in the real app: order, counts, ticks, Finish and Undo, reload, weak ayat clearing, every reader mode; 320, 375 and 1280px; English and Arabic; light and night.
5. README, PROGRESS, `ward-v42`.
