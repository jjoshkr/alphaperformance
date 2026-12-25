# Simplified Chinese translation brief — Alpha Performance site

Audience: 足球运动员（青训到成人业余）和教练，中国大陆 Instagram/社媒受众. Voice: a coach talking to one player. Use 你 (not 您). Short, concrete, no marketing hype. Simplified characters, full-width punctuation（，。：；？！）, no spaces between Chinese and brand words except where the English key has a visible separator (keep " · " and " → " as they are). Half-width digits and units ("10 m", "30 m", "1.84 s", "$20") exactly as in the English.

## Never translate (keep exactly)
Alpha Performance · Lab ("the Lab" → "Lab") · The 0·21·42 Method · Gate 0 / Gate 21 / Gate 42 ("Gate" stays: "周一做 Gate 0") · Push → Cut → Fly · Return-to-Sprint · Return-to-Sprint Ladder · Load → Build → Sprint (rung names stay English) · Case File / Case Files · First 3 Steps Test · My Kit · Coach Wonwoo (write "Coach Wonwoo", not a Chinese name) · Payhip · PayPal · Instagram · DM (私信 may be used in sentences: "发 DM" is fine, prefer "私信我") · REHAB (the DM keyword) · Nordic Curl → 北欧腿弯举 is fine, Copenhagen Plank → 哥本哈根平板支撑 is fine · TRX · ViPR · all prices in $ exactly ($20, $15, "$4.99 / month" → "每月 $4.99") · "PDF".

## Fixed terms
- hamstring → 腘绳肌 · groin → 腹股沟 (adductor → 内收肌) · ankle → 脚踝 · sprain → 扭伤 · strain → 拉伤
- speed → 速度 · 6-Week Speed Program → 6周速度训练计划 · acceleration → 加速 · deceleration → 减速 · cuts / cutting → 变向 · single-leg hop → 单腿跳 · drill → 练习 · session → 训练课 · session card → 训练课卡 · warm-up → 热身 · rest → 休息 · set/rep → 组/次 · pitch → 球场 · coach → 教练 · physio → 理疗师 · cleared → 获准（恢复训练）
- gear → 装备 (nav label "Gear" stays "Gear"; in sentences 装备) · guide → 指南 · program → 训练计划 · test sheet → 测试表 ("Gate 0 Test Sheet" → "Gate 0 测试表") · checklist → 清单 · pick → 推荐 (feature "Find my pick" → "找到我的装备"; "the pick" → "首选")
- no refunds → 不退款 · instant download → 即时下载 · one-time → 一次付费 · Coming soon → 即将上线 · Available → 现已上线
- Buy now → 立即购买 · Get the program → 获取训练计划 · See inside → 查看内容 · What is inside → 包含什么 · Add to My Kit → 加入 My Kit · Ask the coach → 问教练 · Send a DM → 发私信 · Home → 首页
- job (the gear's training job: "One pick per job", "Job 4 · Load without a gym") → 用途

## Rules for the JSON
- Values are the Chinese text for the English key. Keep every HTML tag, attribute and entity exactly (`<br>`, `<span class="accent">…</span>`, `<span class="arr">→</span>`, `&amp;`); translate only the words between tags. Exception: in the hero key with `data-words="3 steps|cut|landing|comeback"` translate the four words too: "前3步|变向|落地|复出" and the visible `<span>3 steps</span>` → `<span>前3步</span>`; the key starts "Win your<br>first …" → write "赢下你的<br>" + the flip span.
- Keep placeholders `{n}`, `{name}`, `{x}` unchanged.
- Keys that are only a brand term, a number, a unit or a URL: copy the key unchanged. Number words "Nine", "Four", "One"…"Ten" → half-width digits "9", "4", "1"….
- ALL CAPS section labels like "01 — THE LIBRARY" → "01 — 资料库".
- Keys ending with " | Alpha Performance" are page titles: translate the part before the bar.
- Fragment keys (start or end with a space, or end with a comma, e.g. "See these ", " for all ", "and I will send it again.") are pieces of a sentence concatenated with a number or link; translate so the pieces still read in order, keeping the leading/trailing space.
- Do not add or drop keys. Valid JSON, UTF-8, same key order.
