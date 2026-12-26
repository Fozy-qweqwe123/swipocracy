# Google Flow Pro Playbook: кат-сцены и эмоции для «СВАЙПОКРАТИЯ»

Полное практическое руководство, собранное по **всем 10 из 10 официальных уроков** раздела «Основы» Академии Google Flow (`flow.google.com/academy`):
1. `welcome-to-flow-academy` (4-шаговый цикл)
2. `quickstart-your-first-clip` (лист героя → кадр → анимация → Scenebuilder)
3. `prompting-fundamentals` (5-частная формула + соблюдение запроса)
4. `creating-new-images` (`🍌 Nano Banana 3`, `x4`, `Reuse prompt`, текст)
5. `using-your-own-images` (`⋮ → Rename`, 4 роли `@`-референсов, `Image Editor`)
6. `bringing-images-to-life` (3 режима видео, `Omni 1.2 Flash`, таймкоды, звук)
7. `consistent-characters-and-products` (`Characters Studio`, `Format`, голос, 2 героя)
8. `extending-your-shots` (`Scenebuilder`, `Extend`, `Start+End`, `Save frame`)
9. `working-with-your-agent` (пакеты до 24 шт., `Agent Instructions`, чекпоинты)
10. `tools` (`Templates`, `Remix`, `Create tool`, 5-частная спецификация)

---

## 0. Выжимка уроков 1–5, 7 и 9 (готовь проект правильно с 1-й минуты)

### A. Три карточки `Agent Instructions` (иконка рядом с Settings в Flow Agent)
Можно держать **до 3 активных карточек** одновременно. Включи `Confirm before generating: Always`, чтобы Агент не тратил кредиты без твоего «Одобрить»:

- **Card 1 · Format:** `Always use 9:16 portrait aspect ratio and generate separate still images (one image per shot, not a grid) unless I ask otherwise.`
- **Card 2 · Style:** `Keep a clean flat-geometric vector tarot-card illustration style inspired by Reigns: dark velvet #141218, champagne gold #E6B85C, ivory #F6F2EA, matte shading. No pixel art, no photorealism, no text or watermarks unless requested.`
- **Card 3 · Workflow:** `Always stop and show me still frames for approval before generating any video.`

### B. Настройка героев в `Characters Studio` (Урок 7)
Вместо ручного прикрепления фото каждый раз заведи ключевых героев слева в **Characters → Create character**:
1. **Portrait (`1:1`):** загрузи наш портрет из `public/sprites/chars/*.jpg` (напр., `char_vladimir_derzhavin.jpg`), назови сверху коротко (`Derzhavin`, чтобы вызывать через `@Derzhavin`).
2. **Body (`16:9`):** переключись в слот **Body** (лицо подхватится автоматически), напиши 1 строкой одежду и нажми кнопку **`Format`** — Flow сам развернёт запрос в 3-ракурсный триптих (`front / 3/4 side / back`) на ровном белом фоне!
3. **Voice & Character info:** выбери голос (**Select a voice**) и впиши характер/жест (напр., *«Спокойная непроницаемая полуулыбка, держит красную папку»*) — **Flow Agent сам будет учитывать это в сценах**.
4. **Два героя в одном кадре:** всегда задавай позиции **`left` / `right`** (`@Derzhavin on the left... @ChairmanWei on the right... Keep both characters unchanged.`). Если герои сливаются — сгенери с одним, потом добавь второго через **Image Editor**!

### C. 5-частная формула запроса и правила (Уроки 3–5)
- **Формула:** `Композиция → Объект → Действие → Место → Стиль и свет`.
- **Важные правила:** критичное — в самом начале; позитивные формулировки вместо «без X» (лучше *«пустая улица»*, чем *«без людей»*); физические детали вместо абстрактного настроения; выдуманные/оригинальные имена героев (без имён реальных политиков, чтобы не словить ложный фильтр).
- **Работа с картинками (`🍌 Nano Banana 3`):** сначала жми **`x4`** для выбора → отмечай удачные **Heart (Избранное)**, лишние в корзину → правь по 1 детали через **`⋮ → Reuse prompt`** или **Image Editor** (с фразой `"keep everything else unchanged"` и **History** справа).
- **Апскейл:** `⋮ → Download` (`1K / 2K / 4K` работает только на картинках, сгенерированных внутри Flow, не на загруженных).
- **Текст на картинке (если нужен):** точные слова в `"кавычках"`, коротко, указать шрифт и место, вычитать ДО анимации в видео!
- **4 роли `@`-референсов (после `⋮ → Rename`):** `Subject` (персонаж/объект), `Style` (стиль), `Composition` (набросок/ракурс), `Light & color` (свет/палитра). Всегда пиши роль каждого `@тега`!

### D. Готовый бриф для Flow Agent на пакет стартовых кадров (Урок 9)
*(На тарифах Plus/Pro/Ultra Агент делает **до 24 вариантов за 1 ход**!)*
```text
I am creating vertical 9:16 cutscene starting frames for a satirical card-strategy game. Using @Derzhavin, @MarcusX, and @PavelCipher, generate 6 separate 9:16 still images (one image per shot, not a grid):
1) Velvet table with fanned tarot cards and a crimson dossier,
2) Night rebellion boulevard in a neon-X city with amber lanterns,
3) Long white marble table hall with @Derzhavin at the far end,
4) Sapphire sky with white paper airplanes from @PavelCipher hitting a crimson shield,
5) Summit dome with a glowing golden wireframe globe,
6) Rocket launch pad inspired by @MarcusX facing a terracotta-red planet.
Keep each character’s exact face, outfit, and flat-geometric vector Reigns style unchanged. Stop and show me all 6 still images before generating any video.
```

---

## 1. Карта инструментов Google Flow: как работать правильно

### Агент vs Кастомный инструмент (`Tools`)
| Критерий | Flow Agent (чат) | Tool (мини-приложение) |
| :--- | :--- | :--- |
| Как работает | Пишешь запрос в диалоге | Нажимаешь кнопки, выпадашки, ползунки |
| Для чего лучше | Разовая задача («придумай 6 кадров») | Повторяемый пайплайн (сделал 3 раза → упаковал в 1 клик) |
| Доступ | Все тарифы | Запуск `Templates`/`Community` — всем; **`Create tool` и `Remix`** — Plus, Pro, Ultra |

> **Правило Академии:** диалог с Tool Builder во время сборки инструмента **не тратит кредиты** — кредиты списываются только при реальной генерации медиа (Flow заранее показывает баннер). Состояние ползунков и загруженных файлов сохраняется автоматически.

### Готовые стартовые инструменты (можно запускать сразу или делать `Remix`)
- **Templates → Shot Explorer** (`https://flow.google.com/shared/tool/aba9acf5-a914-4b71-90d5-5be9abee51e2`) — берёт любой портрет и крутит ракурсы/перспективу сцены.
- **Templates → Simple Sketch** (`https://flow.google.com/shared/tool/fc42a6b7-9bfc-4f75-b4f0-9a3174946d44`) — быстрый набросок мизансцены мышкой → готовый стилизованный кадр.
- **Templates → Mockup** (`https://flow.google.com/shared/tool/611fa902-797c-457d-92de-71a3dc714894`) — переносит графику/обложку в реальные сцены.
- **Community → Grid Architect** (`https://flow.google.com/shared/tool/52da09f1-1da1-4a40-96c6-41d36b3b2392`) — мультиракурсные сетки сцен.
- **Community → LuzRelighting** (`https://flow.google.com/shared/tool/00ea8f4c-32f1-4943-b29b-14f56894184b`) — переосвещение готовых кадров.

---

## 2. Главный пайплайн «Свайпократии» (чтобы стиль *Reigns* не поплыл!)

**Главная ошибка новичков:** генерировать кат-сцены с персонажами через голый `Text → Video` — модель начнёт менять лица и уходить в реализм.

**Правильный маршрут из 4 шагов:**
1. **Загрузи наши 14 портретов** из `D:\MyGame\swipocracy\public\sprites\chars\*.jpg` в проект Google Flow (присвой понятные имена для `@`-упоминаний: `@Derzhavin`, `@MarcusX`, `@PavelCipher`, `@ArtemSiniy`, `@MikhailLyam`, `@ElviraKey`, `@EkaterinaCensor`, `@GeneralGromov`, `@RonaldGold`, `@ChairmanWei`, `@SammyOracle`, `@FreyaNord`, `@Alisa`, `@Vitalik`).
2. **Создай 2 кастомных инструмента (Tools)** по промптам ниже → штампуй из портретов единообразные **стартовые кадры `9:16`** и **листы эмоций `1:1`**.
3. **Оживляй через 2 нужных режима:**
   - **`Video → Frames` (`⋮ → Animate` или `Start` + `End`):** жёстко фиксирует лицо, одежду, свет и стиль *Reigns*! В промпте описывай **ТОЛЬКО движение камеры + 1 физическое действие** — **не** переписывай заново одежду и фон. *(На Pro/Ultra работает **Omni 1.2 Flash** 720p, на Free — **Veo 3.1 - Lite** 720p.)*
   - **`Video → Ingredients` (Omni 1.2 Flash):** добавляешь несколько референсов через `+` и ссылаешься на них через **`@Имя`** (например, `@Derzhavin` и `@ChairmanWei`), чтобы собрать новую сцену/ракурс в одном шаге.
4. **Склеивай и добирай длительность в `Scenebuilder`:**
   - `+ → Extend` справа от клипа на таймлайне (`+3–10s`, по умолчанию `4s`, Omni 1.2 Flash) — продолжай **только физическое продолжение** текущего движения.
   - `Save frame` (пауза в правом нижнем углу превью) — выдерни точный стоп-кадр, чтобы начать с него следующий план без скачка!
   - **Экспорт:** `720p Original`, `1080p Upscaled`, `4K Upscaled` или лёгкий **`270p Animated GIF`** (супер для мобильного PWA и мини-анимаций на карточках!).

### Правила режиссуры Omni 1.2 Flash и Veo 3.1 - Lite
- **1 клип = 1 сюжетный бит.** Если запихнуть 4 действия в 8 секунд, появится морфинг и скачки.
- **Таймкоды внутри клипа** *(Omni 1.2 Flash: `3–10s` Free / до `15s` Plus, Pro, Ultra)*:
  `At the 2-second mark...; at the 5-second mark...`
- **Официальный формат нативного звука и русской реплики:**
  ```text
  [Shot & single motion description]
  [Speaker, visual & voice cue]: «Короткая реплика.»
  Sound: [effects + ambience] · Language: Russian
  ```
- **Точечные правки видео:** кликни на готовый ролик на десктопе → *Describe how to edit this video* (1 правка за раз; можно через `+` прикрепить `@Character`).
- **Референс движения:** видео-референс нельзя звать через `@` — добавь через `+ → Videos` и пиши в промпте `"this video"` (подменит героя на `@Character`, сохранив траекторию и ритм).

---

## 3. Два готовых инструмента (`Tools → Create tool`) + 1 Remix

Официальная 5-частная формула Академии Flow: **Purpose → Inputs → Controls → Output → Rules**.

### Tool #1 — `Swipocracy Cutscene Keyframe Studio` (генератор стартовых кадров `9:16`)
```text
Purpose: Generate consistent vertical 9:16 cutscene starting frames in the flat geometric vector tarot-card style of Reigns for our satirical strategy game.
Inputs: An image picker for one character portrait from my project assets.
Controls:
- Scene location dropdown: Long white marble table hall, X-City night rebellion boulevard, Digital barrier sky with paper airplanes, Dark server monolith hall, Summit 2035 circular golden dome, Midnight ballet stage, Mars launchpad at dusk.
- Lighting mood dropdown: Warm champagne gold spotlight, Tense crimson-and-indigo dusk, Cool teal cyber glow, Dramatic chiaroscuro velvet.
- Shot framing preset chips: Wide Establishing, Medium Heroic, Dramatic Low Angle, Tight Close-Up.
- Grain slider (subtle matte paper texture intensity from 0 to 100, default 30).
Output: 4 starting frames in 9:16 portrait aspect ratio.
Rules: Always keep the selected character's exact face, hairstyle, glasses, accessories, outfit colors, and clean flat-geometric vector art style unchanged. Palette base #141218 dark velvet with champagne gold #E6B85C and ivory #F6F2EA. Strictly NO pixel art, NO 8-bit, NO photorealism, NO text, NO letters, NO watermarks.
```

### Tool #2 — `Reigns Emotion & Pose Sheet` (4 эмоции 1:1 для `Start → End` анимаций!)
```text
Purpose: Create 4 matching square emotion variants from one character portrait for interactive card reactions and Start-to-End video transitions.
Inputs: An image picker for one project character portrait.
Controls:
- Emotion set dropdown: Classic (Neutral, Smug Smirk, Angry Reject, Wide-Eyed Shock), Diplomatic (Calm, Suspicious, Approving Nod, Exhausted).
- Rim light accent dropdown: Champagne Gold (#E6B85C), Crimson (#E5536A), Teal (#4BBFE0), Emerald (#3EC98A).
- Subtle tilt toggle (straight facing vs slight dramatic head angle).
Output: 4 square 1:1 images matching the input framing.
Rules: Preserve the exact character identity, background composition, clothing, props, and flat-geometric vector Reigns illustration style. Only change facial expression, eyebrows, gaze direction, and subtle rim light glow. NO pixel art, NO photorealism, NO text, NO watermarks.
```

### Remix готового `Shot Explorer` (`Templates → Shot Explorer → Remix`)
Открой `Tool Builder` справа и вставь одну строку (по совету Академии — правим точечно, шаг за шагом):
```text
Add a Reigns Style preset bar with 9:16 Vertical Tarot, Dramatic Low Angle, and Velvet Gold Spotlight chips above Perspective, and lock flat geometric vector illustration style with zero text or photorealism.
```

---

## 4. Десять pro-промптов для кат-сцен (по лучшим режимам Flow)

> **Совет перед запуском:** для сцен с героями сначала прогони портрет через **Tool #1**, сохрани лучший кадр `9:16` и запускай видео через **`Video → Frames` (Start Frame)** — либо собирай через **`Video → Ingredients` с `@`-ссылками**.

### 1. `01_intro_cards.mp4` — Интро: «Красная папка» и колода власти
- **Режим:** `Video → Ingredients` · `6s` · `9:16` · `Omni 1.2 Flash`
- **Прикрепить:** `@Derzhavin` `@MarcusX` `@PavelCipher`
- **Промпт:**
```text
Medium overhead shot slowly pushing in on a dark velvet table #141218. Stylized flat geometric tarot-style cards showing @Derzhavin, @MarcusX, and @PavelCipher fan smoothly open across the table under a warm champagne-gold spotlight #E6B85C. At the 2-second mark, a sleek crimson dossier slides from the bottom edge beneath the center card. At the 4-second mark, faint emerald, gold, crimson, and teal emblem glows pulse once around the fan. Single smooth camera push-in, matte paper grain, flat vector Reigns aesthetic, NO pixel art, NO text.
Sound: soft crisp paper card shuffle, warm low cello swell, single delicate harp chime.
```

### 2. `02_xcity_rebellion.mp4` — Последствие: «Народный бунт в Икс-Сити»
- **Режим:** `Video → Frames (Start Frame)` из **Tool #1** (локация: `X-City night rebellion boulevard`) · `6s` · `9:16` · `Omni 1.2 Flash`
- **Подсказка:** Start Frame уже задаёт стиль и город — пишем **только движение + 1 бит**!
- **Промпт:**
```text
Slow dramatic upward camera tilt from street level toward towering glowing geometric X banners. Minimalist dark crowd silhouettes carrying warm amber lanterns drift forward along the boulevard. At the 3-second mark, golden paper banners peel loose and flutter down through the dark velvet sky like falling playing cards. One cohesive slow motion beat, smooth flat-vector editorial animation, NO text.
Sound: distant echoing crowd murmur, cool wind rush, one low muted brass swell.
```
*(Опциональный вариант с русской озвучкой: добавь строку `Narrator, calm low cinematic voice: «Вы сами выбрали это имя.» · Language: Russian`.)*

### 3. `03_long_table_line.mp4` — «Длинный стол и Прямая линия»
- **Режим:** `Video → Ingredients` · `6s` · `9:16` · `Omni 1.2 Flash`
- **Прикрепить:** `@Derzhavin`
- **Промпт:**
```text
Wide symmetrical dolly-in shot down an absurdly long white marble conference table in a dark neoclassical velvet hall. @Derzhavin sits calmly at the far head of the table beneath a single warm champagne-gold spotlight. At the 2-second mark, a sleek crimson leather folder glides smoothly across the polished marble straight toward the camera. Flat geometric vector Reigns aesthetic, crisp architectural shadows, NO pixel art, NO text.
@Derzhavin, calm composed deep baritone voice: «Давайте ответим на все вопросы по порядку.»
Sound: soft marble echo, quiet crimson folder slide, warm low piano chord · Language: Russian
```

### 4. `04_runet_block.mp4` — Последствие: «Цифровой барьер»
- **Режим:** `Video → Ingredients` · `5s` · `9:16` · `Omni 1.2 Flash`
- **Прикрепить:** `@PavelCipher` `@EkaterinaCensor`
- **Промпт:**
```text
Wide low-angle tracking shot looking up through a deep sapphire sky. Crisp white geometric paper airplanes released near @PavelCipher glide upward in formation. At the 2-second mark, a translucent crimson geometric shield wall materializes calmly ahead of @EkaterinaCensor, redirecting the planes smoothly through glowing teal openings. Flat geometric vector animation, subtle matte paper texture, NO text.
Sound: soft paper whoosh, resonant glass barrier hum, airy synth chime.
```

### 5. `05_ch3_deepfake_era.mp4` — Глава III: «Self-Deepfake / Двойник»
- **Режим:** `Video → Frames (Start + End Frames)` — **Start:** обычный портрет героя, **End:** его же эмоция `Smug Smirk` с холодным teal-светом из **Tool #2**! · `5s` · `9:16` · `Omni 1.2 Flash`
- **Промпт:**
```text
Tight centered close-up with a subtle slow zoom-in. The portrait card inside the frame smoothly splits into slightly offset ivory and crimson translucent echoes. At the 2-second mark, the reflection freezes with a tiny calm smirk while teal scan light sweeps vertically once, snapping back into perfect symmetry by the final second. Clean editorial motion graphics, NO pixel art, NO text.
Sound: crystalline glass harmonic, quiet analog whisper, soft low heartbeat pulse.
```

### 6. `06_ch4_energy_divide.mp4` — Глава IV: «Холодный передел»
- **Режим:** `Text → Video` (без лиц героев — безопасно для стиля!) · `5s` · `9:16` · `Omni 1.2 Flash` или `Veo 3.1 - Lite`
- **Промпт:**
```text
Wide panoramic vertical pan rising slowly across a stylized dusk horizon blending burnt amber, deep burgundy, and velvet indigo #141218. Flat geometric wind turbines turn smoothly beside angular oil derricks and sleek dark glass data-center spires. Thin golden energy arcs pulse once between the silhouettes like chess lines. Matte paper grain, crisp bold Reigns-inspired vector style, NO pixel art, NO photorealism, NO text.
Sound: gentle high-altitude wind, soft rhythmic pulse, warm low cello chord.
```

### 7. `07_ch5_summit_2035.mp4` — Глава V: «Мировой Саммит 2035»
- **Режим:** `Video → Frames (Start Frame)` из **Tool #1** (локация: `Summit 2035 circular golden dome`) · `6s` · `9:16` · `Omni 1.2 Flash`
- **Промпт:**
```text
Steady slow forward dolly shot approaching the glowing golden wireframe globe at the center of the dome. Twelve dark tarot-shaped silhouette cards drift smoothly in a slow circular orbit around the globe while warm champagne-gold spotlights cross gently overhead. Single majestic continuous camera move, refined flat-vector aesthetic, NO text.
Sound: expansive quiet hall resonance, rising warm orchestral piano chord, delicate metallic shimmer.
```

### 8. `08_ending_swan_lake.mp4` — Свержение: «Лебединое озеро» (`Сила 100%`)
- **Режим:** `Video → Frames (Start Frame)` из **Tool #1** (локация: `Midnight ballet stage`) · `6s` · `9:16` · `Omni 1.2 Flash`
- **Промпт:**
```text
Static framed theatrical shot. Midnight-blue velvet curtains part gently to reveal the minimalist ivory silhouette of a ballet swan gliding smoothly across a mirror-dark stage under a single golden spotlight. At the 4-second mark, a sealed crimson folder drops softly onto the foreground ledge, dimming the spotlight to calm darkness. Elegant matte Reigns poster style, NO text.
Sound: delicate music-box harp arpeggio abruptly quieted by a soft muffled dossier thud.
```

### 9. `09_ending_patch_v2.mp4` — Свержение: «Замещён патчем v2.0» (`Техно 100%`)
- **Режим:** `Video → Ingredients` · `6s` · `9:16` · `Omni 1.2 Flash`
- **Прикрепить:** `@SammyOracle` (или твой текущий лидер)
- **Промпт:**
```text
Medium static portrait shot inside a dark velvet studio. The seated figure of @SammyOracle peacefully dissolves upward into floating translucent ivory and teal #4BBFE0 geometric triangles drifting like leaves. At the 3-second mark, an identical spotless luminous teal-wireframe double settles smoothly into the exact same pose and gently folds its hands. Calm poetic editorial sci-fi animation, NO pixel art, NO text.
@SammyOracle, soft calm synthetic voice: «Обновление завершено.»
Sound: airy crystalline dissolve chime, subtle descending piano note · Language: Russian
```

### 10. `10_secret_mars_escape.mp4` — Секрет: «Побег на Марс»
- **Режим:** `Video → Ingredients` · `6s` · `9:16` · `Omni 1.2 Flash`
- **Прикрепить:** `@MarcusX`
- **Промпт:**
```text
Wide low-angle vertical tracking shot following a sleek minimalist ivory-and-gold conical rocket launching gracefully past a dark geometric skyline, inspired by @MarcusX. Luminous ribbons of warm amber and crimson stylized smoke trail behind as the camera tracks smoothly upward into deep indigo starry space. At the 4-second mark, a bold serene terracotta-red planet fills the upper frame. Flat geometric retro-modern poster style, matte grain, NO text.
Sound: soft muffled thruster rumble dissolving into a serene soaring string chord.
```

---

## 5. Быстрый чек-лист качества (перед сохранением в `public/cutscenes/`)
- [ ] Совпадает ли стиль с карточками в игре? (Если поплыл → запускай через `Frames`, а не `Text → Video`.)
- [ ] Одно ли ключевое действие в кадре? (Если дёргается → сократи промпт до 1 движения камеры + 1 действия.)
- [ ] Нужен ли супер-маленький вес для веба? (Экспортируй петли для карточек в **`270p Animated GIF`**, а полноэкранные кат-сцены — в **`720p/1080p MP4`**.)
- [ ] Если сцена обрывается рано → кинь клип в **`Scenebuilder` → `+ → Extend`** на 4 секунды вместо перегенерации!
