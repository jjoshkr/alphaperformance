# German translation brief — Alpha Performance site

Audience: football players (youth academy to adult amateur) and coaches, Instagram audience. Voice: a coach talking to one player. Use informal **du** (du/dich/dein), never Sie. Short sentences, concrete, no marketing fluff. Correct German orthography (ä ö ü ß), proper compounds.

## Never translate (keep exactly)
Alpha Performance · Lab (also "the Lab" → "das Lab") · The 0·21·42 Method · Gate 0 / Gate 21 / Gate 42 ("Gate" stays, e.g. "Gate 0 am Montag") · Push → Cut → Fly · Return-to-Sprint · Return-to-Sprint Ladder · Load → Build → Sprint (the rung names Load, Build, Sprint stay English) · Case File / Case Files · First 3 Steps Test · My Kit · Coach Wonwoo · Payhip · PayPal · Instagram · DM · REHAB (the DM keyword) · Nordic (Nordic Curl → "Nordic Curl"), Copenhagen plank → "Copenhagen Plank" · TRX · ViPR · all prices in $ exactly as written ($20, $15, $4.99 / month → "$4.99 / Monat") · units "10 m", "30 m", "1.84 s" unchanged · "PDF".

## Fixed terms
- hamstring → Oberschenkelrückseite (Hamstring is also fine in headings: "Hamstring" is common in German football; prefer "Hamstring" for short labels, "hintere Oberschenkelmuskulatur" only where it reads naturally)
- groin → Leiste / adductor → Adduktor · ankle → Sprunggelenk (Knöchel in casual lines ok) · sprain → Umknicken/Verstauchung · strain → Zerrung
- speed → Schnelligkeit (Speed ok in product names: "6-Wochen-Speed-Programm")
- 6-Week Speed Program → 6-Wochen-Speed-Programm
- single-leg hop → Einbeinsprung · cuts / cutting → Richtungswechsel · deceleration → Abbremsen · acceleration → Beschleunigung · drill → Übung (Drill acceptable) · session → Einheit · warm-up → Aufwärmen · rest → Pause · set/rep → Satz/Wiederholung · pitch → Platz · coach → Coach/Trainer · physio → Physio · cleared → freigegeben · gear → Equipment (page name "Gear" stays "Gear" in nav; in sentences "Equipment")
- guide → Guide (the PDF products) · program → Programm · test sheet → Testbogen (Gate 0 Test Sheet → "Gate 0 Testbogen") · checklist → Checkliste · pick (the recommended item) → Empfehlung/"mein Pick" where it is the feature name "Find my pick" → "Finde deinen Pick"
- no refunds → keine Rückerstattung · instant download → Sofort-Download · one-time → einmalig · coming soon → Bald verfügbar · Available → Verfügbar
- Buy now → Jetzt kaufen · Get the program → Programm holen · See inside → Reinschauen · What is inside → Was drin ist · Add to My Kit → Zu My Kit · Ask the coach → Frag den Coach · Send a DM → DM schicken

## Rules for the JSON
- Values are the German text for the English key. Keep every HTML tag, attribute and entity exactly as in the key (e.g. `<br>`, `<span class="accent">…</span>`, `<span class="arr">→</span>`, `&amp;`), only translate the words between tags.
- Keep placeholders like `{n}`, `{name}`, `{x}` unchanged.
- Keys that are only a brand term, a number, a unit or a URL: copy the key unchanged as the value.
- Keep the same leading/trailing punctuation and the same casing style (ALL CAPS keys like "01 — THE LIBRARY" → "01 — DIE BIBLIOTHEK").
- Keys ending with " | Alpha Performance" are page titles: translate the part before the bar.
- Do not add or drop keys. Output must be valid JSON, UTF-8, same key order.
