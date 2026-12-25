# Spanish translation brief — Alpha Performance site

Audience: football (fútbol) players from youth academies to adult amateurs, and coaches, Instagram audience in Spain and Latin America. Voice: a coach talking to one player. Use informal **tú** (tú/te/tu), never usted, never vosotros (write so it reads naturally in both Spain and Latin America: prefer "ustedes"-free constructions, avoid regional slang). Short sentences, concrete, no marketing fluff. Correct accents and ¿…? ¡…! marks.

## Never translate (keep exactly)
Alpha Performance · Lab ("the Lab" → "el Lab") · The 0·21·42 Method · Gate 0 / Gate 21 / Gate 42 ("Gate" stays: "Gate 0 el lunes") · Push → Cut → Fly · Return-to-Sprint · Return-to-Sprint Ladder · Load → Build → Sprint (rung names stay English) · Case File / Case Files · First 3 Steps Test · My Kit · Coach Wonwoo · Payhip · PayPal · Instagram · DM · REHAB (the DM keyword) · Nordic Curl · Copenhagen Plank · TRX · ViPR · all prices in $ exactly ($20, $15, "$4.99 / month" → "$4.99 / mes") · units "10 m", "30 m", "1.84 s" unchanged · "PDF".

## Fixed terms
- hamstring → isquiotibiales (short labels: "Isquios" is common coach slang; prefer "Isquiotibiales" in headings) · groin → ingle / adductor → aductor · ankle → tobillo · sprain → esguince · strain → distensión/rotura fibrilar (use "distensión")
- speed → velocidad · 6-Week Speed Program → Programa de Velocidad de 6 Semanas · acceleration → aceleración · deceleration → frenada · cuts / cutting → cambios de dirección · single-leg hop → salto a una pierna · drill → ejercicio · session → sesión · session card → ficha de sesión · warm-up → calentamiento · rest → descanso · set/rep → serie/repetición · pitch → campo · coach → entrenador (keep "Coach" as the title: "Coach Wonwoo", "el coach" is fine in casual lines) · physio → fisio · cleared → con el alta
- gear → material (nav label "Gear" stays "Gear"; in sentences "material") · guide → guía (the PDF products: "la guía") · program → programa · test sheet → hoja de tests ("Gate 0 Test Sheet" → "Hoja de tests Gate 0") · checklist → lista · pick (feature "Find my pick") → "Encuentra tu pick" (keep "pick" as the feature word; in sentences "mi elección")
- no refunds → sin devoluciones · instant download → descarga inmediata · one-time → pago único · Coming soon → Próximamente · Available → Disponible
- Buy now → Comprar ahora · Get the program → Consigue el programa · See inside → Ver el contenido · What is inside → Qué incluye · Add to My Kit → Añadir a My Kit · Ask the coach → Pregunta al coach · Send a DM → Envía un DM · Home → Inicio

## Rules for the JSON
- Values are the Spanish text for the English key. Keep every HTML tag, attribute and entity exactly as in the key (`<br>`, `<span class="accent">…</span>`, `<span class="arr">→</span>`, `&amp;`); only translate the words between tags. Exception: in the hero key with `data-words="3 steps|cut|landing|comeback"` translate the four words too (they are shown on screen): "3 pasos|cambio|caída|vuelta".
- Keep placeholders `{n}`, `{name}`, `{x}` unchanged.
- Keys that are only a brand term, a number, a unit or a URL: copy the key unchanged.
- Same leading/trailing punctuation and casing style (ALL CAPS keys like "01 — THE LIBRARY" → "01 — LA BIBLIOTECA").
- Keys ending with " | Alpha Performance" are page titles: translate the part before the bar.
- Do not add or drop keys. Valid JSON, UTF-8, same key order.
