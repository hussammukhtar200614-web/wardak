# وردك (Wardak): installable offline hifz planner (v42)

Wardak (وردك, "your daily portion"), formerly *Hifz planner*. Your existing data carries over: marks, history and downloaded audio use the same storage keys as before.

Upload this folder to any HTTPS static host (GitHub Pages, Netlify or Cloudflare Pages), open it on your phone, then choose **Add to Home Screen**. After the first visit everything runs in the browser, with no servers, accounts or API calls: the app, all 604 mushaf pages, fonts, similar-verse lookup and your data. The only network use is optional. **Listen** streams an ayah from everyayah.com when you haven't added audio for it (inside claude.ai it opens the site instead), and "Save audio for offline" downloads the built-in recitation if you host it.

## Structure
```
index.html             whole app (HTML, CSS, JS in one file)
sw.js                  service worker: shell cache-first (bump VERSION each release → "Update" banner)
manifest.webmanifest   install metadata, standalone, theme #1f5d4c
mutashabihat.json      look-alike ayat: pairs with pages, category and word diff (tools/build_mutashabihat.mjs)
mushaf.json            15-line Madinah pages, line by line (quran-text by quran.ws, KFGQPC Hafs v3.0, CC BY 4.0)
hafs.ttf               KFGQPC Uthmanic Hafs font (© King Fahd Complex, unmodified)
assets/fonts/          Amiri Quran, Amiri, Noto Naskh Arabic, EB Garamond, Inter (SIL OFL), all local
assets/icons/          192, 512, maskable and Apple touch icons
audio/                 (not included) 001–114.mp3 + index.json from tools/build_audio.py
tools/                 build_audio.py, build_pwa.py, build_mutashabihat.mjs, rub-al-hizb.json
```

## Features
- **Typography:** the KFGQPC Uthmanic Hafs font keeps the printed 15-line page layout, waqf signs and ۝ ayah-end markers with Arabic-Indic numbers. The script setting offers Uthmani, Simplified (Quranic annotation signs removed, Amiri Quran) and No diacritics (for self-testing).
- **Arabic and English UI:** full RTL mirroring through `dir="rtl"`. The bottom navigation, cards, progress bars and confidence edges flip; mushaf pages swipe in reading direction.
- **Daily session:** three cards. **New hifz**, **Recent review (sabqi)** (recent pages plus newly memorized surahs) and **Older revision (manzil)**, grouped as Hardcore, Needs revision and Revised.
- **Strength levels:** rate any part **Strong (متقن)**, **Medium (متوسط)**, **Weak (ضعيف)** or **Really weak (ضعيف جدًا)**, from the bar at the end of a recitation or from a part's panel. Strong moves the part into the spaced revised queue, Medium into needs revision, and Weak into تثبيت. Really weak also goes into تثبيت, but it comes round every day, first (see v36).
- **Pace:** Normal, **Light day** (half the revision and half the new pages) or **Catch up** (+15% per missed day, up to 3 days). Missed days never pile up: the plan carries on from where you stopped.
- **Boundaries:** part cards show mushaf pages, Rub' al-Hizb (۞ H30·2), or both.
- **Similar verses:** fully local lookup that highlights whole words only, so letters stay connected. Context of ±1–2 ayat, an "only surahs I've memorized" filter, and a watchlist (Review → Watchlist) with both ayat side by side.
- **Themes:** Light (parchment), **Sepia** (warm paper), **Warm night** (low-light amber on deep brown) and Night. The ☀/◑/☽/☾ button cycles through them; Me → Look has them too.
- **Mushaf page turns:** drag or flick pages (right-to-left), use the ‹ › buttons, or the arrow keys. Only the open page and its neighbours are drawn.
- **Navigation:** the ⌕ quick jump finds a surah by number or name (Arabic or English, with or without diacritics, hamza or alef forms), "juz 5" / "جزء ٥", or a page number. **Focus mode** (More in the reader) hides everything except the page and controls. JSON export and import are under Me → Backup.

## Data notes and fallbacks
- **Positions:** `page + line/15` on the 15-line Madinah page.
- **Rub' al-Hizb starts:** 240 entries `[surah, ayah, position]` from `quran-meta` (Hafs). Positions come from the first line each ayah appears on in `mushaf.json`.
- **Part keys:** confidence is stored per part as `surah:round(start×100)`, so tags survive app updates. If you change the chunk rule, parts that start at a new place begin untagged.
- **Imlaei:** the bundled dataset is Uthmani only. "Simplified" is a normalized display, not a true Imlaei spelling edition.
- **Search and similar-verse matching** ignore diacritics, Quranic signs, tatweel, and the أ/إ/آ/ٱ→ا, ى→ي, ة→ه variants. The full vocalized text is always what's displayed.
- **Saving:** outside claude.ai, data saves to this browser's localStorage. Use Backup to move it to another device.

## What's new in v42
- **A much shorter Today.** Each surah has one row with its status, pages, Recite and a tick. A surah with several parts folds into its row: tap it to see each part. A bar along the top shows the whole day, one segment per part, filled as you go.
- **One order for the day.** Weak ayat and تثبيت come first, then new hifz, recent pages, newly memorized surahs, needs revision and revised. The button at the top always opens the next part in that order.
- **Weak ayat and recent pages have their own ticks.** They count towards finishing the day. They do not add to the pages logged.
- **Reader bars that fit a phone.** The bottom bar has Contents, previous, page number, next and More. The ≈ button used to run off the edge of small phones in English.
- **More** holds similar verses, first letters, text size, reciter, memorization status, focus mode and, in the mushaf, today's review.
- **One-line header.** Language and theme are in Me, under Look and language. The settings button at the top of every tab goes straight there.

## What's new in v41
- **Today's ticks stay.** Closing or reloading the app part-way through a session used to clear the day's ticks and any surah added by hand, so Finish logged fewer pages than you recited. Today's session now comes back exactly as you left it.
- **Goal dates work for every surah.** A "finish it by" date was only kept for surahs 2–16; it is now kept for all 114.

## What's new in v40
- **A calmer mutashabihat drawer.** It now opens only for ayat that have entries in `mutashabihat.json`. Tapping any other ayah in mutashabihat mode opens its normal sheet. The drawer no longer has empty-state cards, made-up comparisons or forced placeholders. The ≈ button on an ayah's sheet, and the link in Review → Weak, appear only when that ayah has look-alikes.
- **One clean card per counterpart.** Each card has:
  - the reference as a one-tap jump, for example «الأعراف ١٩، ص ١٥٢»;
  - the verse as one flowing Uthmanic line;
  - one short reason line when there is something to say, for example «الفرق في كلمة أو كلمتين، منها «و» هنا و«ف» هناك» or «اللفظ نفسه؛ يليها هنا … وهناك …»;
  - one optional note, «طريقتي للتفريق بينهما».

  The note is saved locally in the same `mnotes` store as before, so existing notes still show.
- **Plainer highlights.** Only the words that differ are marked, always as whole words, and neighbouring differing words merge into a single mark. The mark is a soft amber tint (`#fef3c7` with a `#b45309` underline; a dimmer amber at night) instead of the indigo boxes.
- **Removed:** the word-box and sub-row UI, the letter-level pieces, the category badges and rule tags, the side-by-side columns and the "show context" control.

## What's new in v39
- **Turning pages in the wird.** The wird is no longer stuck on its own pages. Previous and Next stay enabled at its edges, and so do the side arrows, the ←/→ keys, a swipe, Contents (now in the wird bar too) and Go to page. Going past the wird opens the whole mushaf at the next page, or the next printed spread on wide screens. The wird session waits untouched: what you revealed, your stumbles and hide mode all stay. The «↩ ورد اليوم: ٢٦٤–٢٦٧» pill, or ↩ at the top, brings you back, and the wird's pages carry a «ورد اليوم» badge while you browse. Pages 1 and 604 are the only hard ends.
- **The page map shows surahs.** Every juz row lists its surahs, for example «الحجر، النحل» or «النبأ … الناس، ٣٧ سورة». A notch on a square marks where a surah starts. A new «حسب الجزء / حسب السورة» switch adds a view with all 114 surahs as status bars. Tapping a square, or hovering one with a mouse, shows the juz, page and each surah on it with its status (مُراجَع / يحتاج مراجعة / يحتاج تثبيت / ضعيف جدًا / حفظ جديد / غير محدد), plus «انتقل إلى الصفحة». A tapped popover stays put while the mouse moves to its button. Really weak pages have their own colour on the map.
- **Mutashabihat one ayah at a time.** Pages are no longer coloured by default. ≈, at the top and in the wird bar, now switches mutashabihat mode on and off. In that mode the look-alike ayat get a soft tint, and tapping an ayah opens a compact drawer for exactly that ayah. The drawer shows its counterparts, the letter-level marks, the rule note, your personal note and Go to page, or «لا توجد متشابهات مسجلة لهذه الآية» when it has none. With the mode off, an ayah's sheet still has its ≈ button. The old `twins` setting is kept in storage, and the new setting is `mutHL`, which is off by default.
- **Reciter picker in the player.** The picker used to appear only inside the player's error message, so normally you couldn't see it. It now sits in the player itself, right above play/pause. It lists الحصري (مرتّل), المنشاوي (مرتّل), أبو بكر الشاطري and the other reciters, and switching saves at once and restarts the current ayah with the new voice.
- **Player overlap fix.** The mini player covered the top row of the reader's two-row bar, because it never received the bar's height. It now sits right above the bar.

## What's new in v38
- **One status picker everywhere.** The surah sheet, each juz of a surah, the juz list and the reader's status sheet all share it. It offers five levels in two rows: مُراجَع (Revised), جديد (New), مراجعة (Needs revision), تثبيت (Needs تثبيت) and **ضعيف جدًا (Really weak)**. One tap sets the level, saves it and redraws at once.
- **Really weak sets two things at once.** The part goes to the تثبيت track, and the really weak level is placed on every part in the range, so it comes back every day and first (see v36). Picking any other level takes "really weak" off and leaves other strength levels alone.
- **Clearing is never accidental.** «✕ مسح» is separate from the levels. The first tap only arms it, and it shows «تأكيد المسح» for 4 seconds; a second tap marks the surah or juz غير محفوظ (not memorized).
- **Setup grid on touch screens.** A tap paints exactly one juz or surah, and the grid scrolls with `touch-action: pan-y`. Dragging across cells only paints after you turn on **وضع الرسم (Paint mode)**. With a mouse, dragging still paints. The brushes are مُراجَع · حفظ جديد · يحتاج تثبيت · ضعيف جدًا · غير محفوظ / مسح. Really weak is saved as تثبيت plus the level, and Today's wird starts with it.
- **Choosing a surah.** The cramped inline scroll box is gone from «أين تحفظ الآن؟», from the revision start point, from the khatmah dialog and from the reader's Go to panel. Each now shows a compact button that opens a search sheet. On phones it is a bottom sheet that respects the safe area. Rows show the surah number, name, ayah count and starting page. Keys: ↓ / ↑ move through the list, Enter picks, and Escape closes and returns focus.
- **Mutashabihat at the letter level.** When two differing words mostly share their letters, only the letters that differ are marked strongly: وَكُلَا / فَكُلَا marks just و and ف, and a dropped or added letter is marked the same way. Words in uneven stretches are paired by their letters first. Each difference gets a tag: «و ↔ ف», «زيادة حرف», «الكلمة نفسها بصيغة أخرى», «بداية الآية» or «خاتمة الآية». The tags only state what the letters prove, so there are no guesses such as "singular/plural".
- **Accessibility.** An axe-core WCAG 2.2 AA audit is clean in light and night mode for the picker, the armed Clear, the setup grid, the surah sheet and the comparison card. The armed button's night contrast and the gold quarter-hizb labels on Really weak parts were fixed. Hover effects only apply on devices that can hover, so they no longer stick after a tap.

## Mutashabihat data (`mutashabihat.json`)
`{v, about, fields, categories, kinds, marks, hunks, pairs}`. Each pair is `[n1, a1, p1, n2, a2, p2, cat, kind, run, hunks, marks]`:
- surah and ayah numbers, with Madinah page numbers from `mushaf.json`;
- `cat`: `c` السياق والمعنى (context and meaning), `r` قاعدة ضبط (rule) or `e` بداية ونهاية (opening and ending);
- `kind`: `same`, `order`, `prefix`, `edge`, `extra`, `swap` or `mixed`;
- `run`: the longest shared run of words;
- `hunks`: the word diff as `[startA, lenA, startB, lenB]`;
- `marks`: bit 1 means ayah 1 is coloured in the mushaf, bit 2 means ayah 2 is.

The file is rebuilt from the mushaf text with `node tools/build_mutashabihat.mjs`, so every number comes straight from the printed page. The highlighted words and the one-line reason are worked out in the app from the same text (since v40, whole words only).

## Credits and sources
- **Quran text and page layout:** quran-text (quran.ws), KFGQPC Uthmanic Hafs v3.0, CC BY 4.0.
- **Font:** `hafs.ttf` is the KFGQPC HAFS Uthmanic Script v3.0 by King Fahd Glorious Quran Printing Complex (fonts.qurancomplex.gov.sa). It is bundled unmodified, with its licence and copyright in the font's name table.
- **Audio, streamed per ayah:** www.everyayah.com, with verses.quran.com, cdn.islamic.network and mirrors.quranicaudio.com as fallbacks. The reciters include الحصري (مرتّل) `Husary_128kbps`, المنشاوي (مرتّل) `Minshawy_Murattal_128kbps` and الشاطري `Abu_Bakr_Ash-Shaatree_128kbps`.

## What's new in v37
- **Reciters:** added **الشيخ أبو بكر الشاطري (Abu Bakr Al-Shatri)**. Its audio comes from everyayah.com, with quran.com, islamic.network and the quranicaudio mirror as fallbacks, tried in that order.
- **Murattal named explicitly:** Al-Husary and Al-Minshawi now appear as **الشيخ محمود خليل الحصري (مرتّل)** and **الشيخ محمد صديق المنشاوي (مرتّل)**, so they can't be mistaken for Al-Minshawi (مجوّد) or Al-Husary (المعلّم). Buttons and the mini player use the short names, such as «الحصري (مرتّل)».
- Al-Minshawi murattal also gained islamic.network as a fourth fallback.
- The new reciter works with everything else the player does: next ayah, repeat and A–B loop, speed, Save audio for offline, and the "couldn't play" message with Try again and a reciter picker. Your choice is kept in your saved settings.

## What's new in v36
- **Really weak (ضعيف جدًا), a fourth strength level** below Weak, shown in plum. Plum is kept apart from the rust of weak ayat, the rose of stumbles and the indigo of mutashabihat, and it has a softer shade at night.
  - A really weak part comes round **every day, first** in today's تثبيت, on top of the normal share. The cap is max(2, تثبيت pages) a day; the least recently recited parts go first, and a part never appears twice, including in a khatmah cycle.
  - It has its own section at the top of **Today's review**. It shows as a plum badge and edge on Today, on the surah's part grid, and as a small badge in the mushaf page header.
  - **Review → Weak** now has filters: All, Really weak, Weak ayat and Mutashabihat. The last shows weak ayat that have a look-alike or were marked as a mix-up.
  - The level and its last-recited date are saved with your data and included in backup and restore. Stored values: `solid` / `shaky` / `review` / `vweak` in `S.conf`, plus `r`, the last-recited date.
- **Strength toggle fixes:**
  - The reader's level buttons now start on the level you saved. They used to start blank.
  - A tap saves at once, so closing with ✕ no longer loses it.
  - Tapping the selected level clears it. Before, the old level stayed saved.
  - The part panel keeps its buttons when a new level moves the part to another queue.
  - The labels are now one set everywhere: متقن / متوسط / ضعيف / ضعيف جدًا. "Needs review / يحتاج مراجعة" used to send a part to تثبيت while sharing a name with the Needs revision status.

## What's new in v35
- **Mutashabihat in their own colour.** Ayat that have a look-alike elsewhere get a soft indigo tint on the mushaf page. Indigo is kept apart from the rust underline of weak ayat, the rose of stumbles and the gold ornaments, and it has a lighter shade in the night themes. The ≈ button in the reader's top bar shows or hides the colours (Me → Look has the same switch).
- **Comparison view.** Tap a coloured ayah to see each look-alike with its surah, ayah and page:
  - The differing words are highlighted in indigo on both sides, and a dashed mark shows where the other ayah has extra words.
  - The two ayat sit side by side on a wide screen and stacked on a phone.
  - Each pair has a category badge: **قاعدة ضبط · Rule** (one or two small edits), **بداية ونهاية · Opening & ending**, or **السياق والمعنى · Context & meaning**. Below it is a note that names the exact differing words; identical ayat are told apart by the ayah that follows each.
  - **My way to tell them apart** is a personal note per pair. It is saved on the device and included in backups.
  - **Go to page** jumps to the other ayah and highlights it.
- **`mutashabihat.json`:** 3,264 pairs covering 2,114 ayat, generated from `mushaf.json` by `tools/build_mutashabihat.mjs`. A pair is included when the ayat share a run of 5 words, or 60% of the ayah, or (new) most of their words in the same order with gaps. The new test catches reordered wording such as al-Baqarah 58 and al-A'raf 161. The file is cached for offline use. If it can't load, the app falls back to the on-device lookup.
- **Wird reader matches the mushaf.** Daily portions now use the same page size, two-page spread, side arrows and bottom bar as the Mushaf tab. The bar has Letters, previous page, the page number (with "1 of 3"), next page and Similar. Below it are Word, All, Next ayah and Hear, or the confidence buttons and Finish. Tips above the page are measured, so the page still fits the screen.

## What's new in v34
- **Pages fit the screen.** The Mushaf sizes its pages from the screen height, so a whole page (or a whole two-page spread) sits between the top bar and the bottom controls with nothing cut off: two pages side by side from 1024 px wide (or a sideways tablet or phone), one page on narrower screens. The column is rounded to whole pixels, so the open spread no longer drifts a few pixels sideways deep into the mushaf. Small phones (under about 700 px tall) keep a readable page width and scroll a little.
- **Previous / next page.** A bottom bar holds ‹ previous · page number · next ›, laid out right-to-left like a printed mushaf (previous on the right) in Arabic and English. On wide screens there are also large arrows beside the pages. One step is one page, or two in the spread; the buttons switch off at pages 1 and 604. Arrow keys and swipes work as before (→ previous, ← next).
- **Contents (الفهرس).** From the bottom bar or the Mushaf tab: all 114 surahs (number, name, ayah count, juz, starting page) and all 30 juz (starting surah and ayah, page range), with a search box (name or number; Enter opens the first match). The surah or juz you are reading is highlighted; a tap opens the mushaf at its first page and lights up its first ayah. Starting pages come from `mushaf.json` and were checked for all 114 surahs and 30 juz.
- Today's review moved into the same bottom bar (with its count), freeing the row above the page.

## What's new in v33
- **The whole mushaf in one reader.** The Mushaf opens on all 604 pages, so page turns run from page 1 to page 604 without stopping at the end of a juz. Tap the page title to jump by page number, juz or surah (searchable).
- **Single page or two-page spread, your choice.** On screens 700 px and wider, the book icon in the reader's top bar switches between one page and the two-page spread; the choice is remembered. Phones held upright always show one page. Facing pages now share one type size, so they are the same height as in print.
- **Page furniture.** The page header shows the juz and hizb (الجزء ٣ · الحزب ٥), and the ۞ rub' and ۩ sajdah signs are printed in gold.
- **Weak ayat from the mushaf.** Tap an ayah → **Mark as weak**. It is saved at once and comes back after 1, 3, 7 and 14 days. Pick a reason (متشابهات, البداية والخاتمة, الوقف, التجويد) and add a short note; jump to its similar ayat or to pinned pairs. Weak ayat carry a light dotted underline.
- **Hide mode (إخفاء).** Every word on the page is blurred in place (the page keeps its exact shape). Tap a word to show it and the words before it in its ayah, or use **Word**, **Ayah**, **Page** and **↺ Hide again**. If Me → Look → "Ayat you haven't recited yet" is set to Hidden, words become blank bars instead of blur.
- **Today's review (مراجعة اليوم).** From the Mushaf tab, the reader, or the weak-ayat card on Today: weak ayat due today, today's portions, and what is coming up. **Open** turns the mushaf to the page and lights up the ayah; **✓** records a clean review and moves it to its next interval.
- **Warm night theme** for reading in low light.
- **Install:** the manifest now says `dir: rtl`, `lang: ar` and any orientation (a sideways tablet opens the spread).
- **Data:** weak-ayah reasons, notes and last-review dates are new optional fields on the existing `slips` entries in `hifz-planner-v1`, so older backups load unchanged and JSON export/import carries them.

## What's new in v32
- **Two-page mushaf spread:** on wide screens (900 px or more, or a landscape screen 700 px or more) the reader shows two pages side by side, like a printed mushaf.
  - The odd page is on the right and the even page on the left, meeting at a shaded spine.
  - The spread is sized from the screen height, so both whole pages fit on screen at once.
  - Swipes, the ‹ › buttons and the arrow keys turn a whole spread.
  - The title shows both page numbers, for example «الصفحتان 3–4».
  - A section that starts on an even page leaves the right-hand side of its first spread blank, as in the printed copy.
  - Phones held upright keep one page; turning one sideways switches to the spread.

## What's new in v31
- **Setup flow:**
  - Tapping a hifz level goes straight to the next step; step 1 has no Next button.
  - The step bar stays on one row.
  - The Arabic title has room so it isn't clipped.
  - Content has bottom padding to clear the navigation bar.
- **Searchable surah picker** replaces the native surah dropdown, in both "Another surah" and the start-point picker. Labels are isolated with `<bdi>` (`114 - سورة الناس` / `114. An-Nas`), so numbers never flip.
- **Status brush:**
  - Pick Revised, Newly memorized, Needs تثبيت, Needs revision (hafiz flows) or Clear, then tap or drag across juz or surahs.
  - Tapping an item that already has that status clears it.
  - The surah view shows names in a responsive grid with a search box.
  - Bulk helpers: Select all as Revised, Juz Amma (78–114), Clear selection.
- **Final summary:** hifz level, new memorization and direction, where revision starts, counts per status and daily pace, with a **Start Today's wird** button.

## What's new in v30
- **Hifz strength setup.** On first use the app asks how strong your hifz is: *Full hafiz, solid* (حافظ متقن), *Full hafiz, needs consolidation* (حافظ يحتاج تثبيت ومراجعة) or *Currently memorizing* (في مرحلة الحفظ).
  - **Solid:** every juz starts as Revised.
  - **Needs consolidation:** every juz starts as Needs revision.
  - **Currently memorizing:** keeps the old "where are you memorizing" step.
  - In all three, the juz grid (or a 114-surah grid) cycles through Revised, Needs revision, Needs تثبيت, Newly memorized and clear.
  - The grid has a **Select all as Revised** shortcut.
  - Finishing the setup saves `hasCompletedOnboarding`.
- **"Where do you want to start your revision?"** appears under the grid. Pick a juz, a surah or a mushaf page, or tap Juz 1 or Juz Amma. Today's wird and the khatmah cycle start from there.
- **Khatmah cycle** (7, 10, 15 or 30 days):
  - Every memorized page comes round once per cycle, starting from the chosen spot and wrapping round.
  - Each day gets the pages left divided by the days left, but never more than 1.5 normal days, so missed days stretch the cycle instead of piling up.
  - تثبيت pages are added on top of each day's portion.
  - A progress bar on Today shows the current day, the percentage done and today's pages.
  - Change the cycle or turn it off from Me → Khatmah cycle.
  - Undo of a finished day also moves the cycle back.
  - The cycle is kept in backups (`khatma`).
- **Reset progress** (إعادة ضبط التقدم), in Me:
  - *Reset cycle only* restarts the khatmah from a new start point and keeps statuses and the slip log.
  - *Reset everything* clears statuses, the schedule, streak, history and the slip log, then reruns the setup. Its dialog offers **Export JSON backup first**, and the toast offers Undo. Bookmarks, notes, settings and saved audio stay.

## What's new in v29
- **Audio on networks where the CDN is half-broken:** everyayah.com and its quranicaudio mirror share one CDN (BunnyCDN), and some of its edge servers (for example `169.150.247.34`) don't answer on some networks. Which one a browser gets depends on its DNS, so audio could work on a phone and fail in desktop Chrome on the same connection. Each reciter now also has sources on other networks: `verses.quran.com` and `cdn.islamic.network`.
  - A source that sends nothing for 5 s is skipped.
  - The source that played is remembered per reciter (localStorage `ward-audiosrc`), so later visits start with it.
  - Files from islamic.network play but can't be saved offline (that server doesn't allow it), so saving uses the other sources.

## What's new in v28
- **Audio that starts in the tap:** "Listen" and ▶ buttons build the ayah list from a built-in table of ayah counts, so they no longer wait for `mushaf.json`. The stream starts inside the tap, which iPhones require, and audio works even when `index.html` is opened straight from the folder. A banner then explains that the browser blocks the mushaf text and fonts on a `file://` page, and links to the hosted app.
- **Active recall:** "▶ Hear" plays the hidden ayah while its text stays blurred; tap the ayah to reveal it once you've checked yourself. An **A–B loop** in the player drills a passage: tap A–B on the first ayah, again on the last, again to stop.
- **Lock screen and earbuds:** Media Session metadata (surah, ayah, reciter, artwork) with play, pause, previous/next ayah and seek.
- **Range requests:** the service worker answers `Range` requests for cached surah files with a real `206`, which Safari needs.
- **Home:** Today's wird, Needs تثبيت ("Do these first") and Streak tiles, and one **Start today's session** button. It works through new hifz, then recent review, then تثبيت, then regular revision.
- **Similar verses:** a تثبيت passage always shows its look-alike dots, and marking any stumble on an ayah that has look-alikes opens the comparison.
- **Offline storage:** ⤓ Save audio on every juz and in every surah sheet, with progress. Me → Offline shows storage used and lets you protect it from automatic cleanup.
- **Backup:** the file adds a readable `statuses` section (`revised`, `needs_revision`, `hardcore_revision`, `newly_memorized`, with `updatedAt`), and a file with only that section can be restored.
- **Design pass:**
  - emerald-tinted neutrals, and warm tinted shadows instead of black;
  - animations limited to `transform`/`opacity`/`translate`;
  - button labels kept to one line, with shorter labels where needed;
  - an eased multi-stop fade; `svh` sheet heights; no sideways scrolling at 320px;
  - slashed zeros for numbers that act as identifiers; full description, Open Graph and Twitter tags, with `assets/og.png`.
- **Motion:** buttons are magnetic (they lean a few pixels toward a mouse pointer; never on touch, never with reduced motion), and in-page jumps scroll smoothly. Switching tabs still jumps straight to the top.

## What's new in v27
- **Audio fix:** the bare `everyayah.com` host stopped answering (its DNS points at a server that never replies), so every stream hung until it timed out. Audio now comes from `www.everyayah.com`, with `mirrors.quranicaudio.com/everyayah/` as an automatic second try (every reciter except Maher). A failed ayah shows a toast plus Retry, another reciter, or the link.
- **Offline audio:** ayat you play are saved to this device (IndexedDB `hifz-audio`, the same store as imported audio), and ⤓ in the player saves the whole list. Offline, a saved ayah plays and an unsaved one says so. Turn this off, or clear the saved audio, under Me → Offline.
- **Statuses for surahs, juz and sections:** Revised (مُراجَع), Needs revision (يحتاج مراجعة), Needs consolidation (تثبيت), Newly memorized (حفظ جديد), Not memorized (غير محفوظ).
  - A juz status covers exactly that juz's pages, even inside a surah (Juz 2 is the middle of Al-Baqarah). The daily plan schedules those pages under that status.
  - Pickers sit on each juz in Mushaf → By Juz, in each surah's sheet (with one picker per juz for long surahs), and in the reader (tap the page title).
  - An overview bar and counts on the Mushaf tab; tapping a count filters by that status.
  - Stored values stay `solid`/`need`/`hard`/`new` so existing data keeps working. Each mark now has an `at` timestamp, and section statuses live in `parts`, keyed by surah, as page ranges.

## What's new in v26
- **Startup fix:** saved data with confidence tags or a pace no longer crashes on load (`clean()` used `isDate` before declaring it). A fresh install now starts with every setting filled in.
- **Encoding:** `<meta http-equiv="Content-Type" content="text/html; charset=utf-8">` is the first tag in `<head>`. The service worker adds `; charset=utf-8` to every HTML, JS, CSS, JSON and manifest response, so a host that sends no charset can't garble the Arabic. All files are UTF-8 without a BOM.
- **Missing files:** only `index.html` and the manifest are required to install. If `mushaf.json` or `hafs.ttf` is missing or slow, the app still installs and says so: a banner with "Try again" on the Mushaf tab, a slow-loading note in the reader, and a note when the Quran font falls back to Amiri Quran.
- **Typography:** Quranic text, surah names, page heads, frames, badges and previews all use `"KFGQPC Hafs","Amiri Quran",serif` with ligatures and contextual forms on.
- **Quick setup:** with nothing marked, Today shows three steps: where you are memorizing (and the direction), which juz you know (tap for Revised or Newly memorized), then "Generate my daily plan". It can be rerun from Me.
- **Mushaf tab:** By Juz | By Surah | Bookmarks & weak ayat. Juz are collapsed except your current one, and each shows a summary and a progress bar. Search and filters open the juz that match.
- **Audio:** one mini player above the nav bar with previous/next ayah, play/pause, speed (0.75×, 1×, 1.25×) and repeat (×1, ×3, ×5, ∞). It keeps playing when the reader closes. A failed or stalled (12 s) stream offers Try again, another reciter, or the ayah on everyayah.com. iOS is unlocked with a silent clip played during the tap, and streaming is no longer blocked inside claude.ai.
- **Self-test:** "Test me" in the mushaf hides the page from the current ayah. "Word by word" reveals one word per tap, beside the existing blur and first-word hint. Pages can be bookmarked (☆).
- New saved fields: `settings.speed`, `settings.reveal`, `settings.onboarded`, `bookmarks`. No existing localStorage, IndexedDB or cache key changed.

## Performance notes (v25)
- **Startup:** the shell and Today's session render first. `mushaf.json` is read when the phone is idle, then the search index (normalized words for every ayah) is built in small idle slices and reused by similar verses, twins and diffs.
- **Re-renders** patch the existing DOM (a small diff in `index.html`), so ticking a surah, tagging confidence or playing audio never resets scroll, focus or open panels.
- **Reader:** about 3 pages are drawn at a time, `content-visibility`/`contain` keep the others cheap, and each page's line fit is measured once after the Hafs font loads (it is preloaded with `font-display:block`, so lines don't jump).
- **Caches on this device:** IndexedDB `ward-cache` holds the similar-twin results. IndexedDB `hifz-audio` and the Cache Storage `hifz-audio` hold audio.
- **Audio fallback:** imported files, then the built-in recitation, then streaming. The worker answers `{}` for a missing `audio/index.json`, so nothing 404s in the page.
- `tools/build_pwa.py` builds from a `hifz-planner.html` source that isn't in this folder. These changes were made in `index.html` directly.
