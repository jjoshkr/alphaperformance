# Japanese translation brief — Alpha Performance site

Audience: サッカー選手 (ジュニアユース〜社会人アマチュア) and 指導者, Instagram audience in Japan. Voice: a coach speaking to one player. Use polite but direct です/ます体 (not casual だ/である, not keigo-heavy). Short sentences, concrete, no marketing hype. Full-width punctuation (、。) and no spaces between Japanese and brand words except where the English key has a visible separator (keep " · " and " → " as they are). Use half-width digits and units ("10 m", "30 m", "1.84 s", "$20") exactly as in the English.

## Never translate (keep exactly)
Alpha Performance · Lab ("the Lab" → "Lab") · The 0·21·42 Method · Gate 0 / Gate 21 / Gate 42 ("Gate" stays: "月曜日にGate 0") · Push → Cut → Fly · Return-to-Sprint · Return-to-Sprint Ladder · Load → Build → Sprint (rung names stay English) · Case File / Case Files · First 3 Steps Test · My Kit · Coach Wonwoo ("ウォヌコーチ" is NOT used; write "Coach Wonwoo") · Payhip · PayPal · Instagram · DM · REHAB (the DM keyword) · Nordic Curl → ノルディックカール is fine, Copenhagen Plank → コペンハーゲンプランク is fine · TRX · ViPR · all prices in $ exactly ($20, $15, "$4.99 / month" → "月額 $4.99") · "PDF".

## Fixed terms
- hamstring → ハムストリング · groin → 鼠径部 (adductor → 内転筋) · ankle → 足首 (medical: 足関節; prefer 足首) · sprain → 捻挫 · strain → 肉離れ
- speed → スピード · 6-Week Speed Program → 6週間スピードプログラム · acceleration → 加速 · deceleration → 減速 · cuts / cutting → カット（切り返し） use "カット" · single-leg hop → 片脚ホップ · drill → ドリル · session → セッション · session card → セッションカード · warm-up → ウォームアップ · rest → 休息 · set/rep → セット/回 · pitch → ピッチ · coach → コーチ · physio → 理学療法士 · cleared → 復帰許可が出た
- gear → ギア (nav label "Gear" stays "Gear"; in sentences ギア) · guide → ガイド · program → プログラム · test sheet → テストシート ("Gate 0 Test Sheet" → "Gate 0 テストシート") · checklist → チェックリスト · pick → ピック (feature "Find my pick" → "自分のピックを見つける"; "the pick" → "おすすめ")
- no refunds → 返金不可 · instant download → 即時ダウンロード · one-time → 買い切り · Coming soon → 近日公開 · Available → 販売中
- Buy now → 今すぐ購入 · Get the program → プログラムを手に入れる · See inside → 中身を見る · What is inside → 中身 · Add to My Kit → My Kitに追加 · Ask the coach → コーチに聞く · Send a DM → DMを送る · Home → ホーム
- job (the gear's training job: "One pick per job", "Job 4 · Load without a gym") → 用途

## Rules for the JSON
- Values are the Japanese text for the English key. Keep every HTML tag, attribute and entity exactly (`<br>`, `<span class="accent">…</span>`, `<span class="arr">→</span>`, `&amp;`); translate only the words between tags. Exception: in the hero key with `data-words="3 steps|cut|landing|comeback"` translate the four words too: "最初の3歩|カット|着地|復帰" and the visible `<span>3 steps</span>` → `<span>最初の3歩</span>`; the key starts "Win your<br>first …" → write "勝つのは<br>" + the flip span (so it reads 勝つのは 最初の3歩).
- Keep placeholders `{n}`, `{name}`, `{x}` unchanged.
- Keys that are only a brand term, a number, a unit or a URL: copy the key unchanged.
- ALL CAPS section labels like "01 — THE LIBRARY" → "01 — ライブラリ".
- Keys ending with " | Alpha Performance" are page titles: translate the part before the bar.
- Fragment keys (start or end with a space, or end with a comma, e.g. "See these ", " for all ") are pieces of a sentence concatenated with a number or link; translate so the pieces still read in order, keeping the leading/trailing space.
- Do not add or drop keys. Valid JSON, UTF-8, same key order.
