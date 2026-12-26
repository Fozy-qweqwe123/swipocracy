# Мобильный UX/UI, пиксель-арт и архитектура: «СВАЙПОКРАТИЯ» (SWIPOCRACY)

Спецификация заточена под окружение разработчика (**Windows + Node.js / npm / Git**): мгновенный запуск в браузере и на телефоне как **PWA**, плюс бесшовная сборка в **Android / iOS через Capacitor** без переписывания кода.

---

## 1. Технологический стек и дерево проекта

### Стек (Touch-First Web / PWA → Capacitor)
- **Сборка и ядро:** `Vite 6` + `React 19` + `TypeScript (strict)` — быстрый HMR, лёгкий бандл (`dist/`), идеальная совместимость с PWA и Capacitor.
- **Стилизация:** `Tailwind CSS` + CSS-переменные дизайн-токенов + утилиты под пиксельную эстетику (`image-rendering: pixelated`, ступенчатые 2px рамки, `env(safe-area-inset-*)`).
- **Состояние и сохранения:** `Zustand` (`persist` в `localStorage`) — активный забег, мета-архив и настройки.
- **Игровой движок (`src/engine/`):** 100% чистый TypeScript **без React/DOM-зависимостей**. Юнит-тесты на `Vitest`, включая прогон 1000 симуляций колоды.
- **Физика свайпа:** нативные **Pointer Events** (`setPointerCapture`) + кастомный spring-контроллер на `requestAnimationFrame`, обновляющий `transform: translate3d(...) rotate(...)` через DOM `ref` и передающий `swipeProgress` прямо в `<canvas>` портрета. **Ноль React re-render во время драга → стабильные 60/120 FPS**.
- **Оффлайн-шрифты:** self-hosted через `@fontsource/*` (100% оффлайн работа в PWA и Capacitor).
- **PWA + Native Wrap:** `vite-plugin-pwa` (Workbox precache, `display: "standalone"`, `orientation: "portrait"`) + `@capacitor/core`, `@capacitor/cli`, `@capacitor/haptics`, `@capacitor/status-bar` через прослойку `src/platform/`.

### Структура папки `D:\MyGame\swipocracy\`

```text
D:\MyGame\swipocracy\
├── docs/                          # Дизайн-документация (CONCEPT, MECHANICS, TECH_AND_ART)
├── public/
│   ├── icons/                     # PWA иконки (192x192, 512x512, maskable)
│   └── sprites/                   # Опциональные внешние PNG-спрайтшиты (240x48 = 5 кадров)
├── src/
│   ├── main.tsx
│   ├── App.tsx                    # Оболочка 9:16, роутинг экранов (Title / Game / Legacy / Archive)
│   ├── styles/
│   │   ├── tokens.css             # Палитра, типографика, safe-area переменные
│   │   └── pixel-ui.css           # Пиксельные рамки, CRT-scanlines, анимации тикера/тряски
│   ├── engine/                    # ЧИСТАЯ ЛОГИКА (0 зависимостей от React/DOM)
│   │   ├── types.ts               # MeterKey, Card, Choice, Modifier, TrumpCard, GameState, MetaState
│   │   ├── prng.ts                # Детерминированный Mulberry32 PRNG
│   │   ├── rules.ts               # Расчёт дельт, M_vol, модификаторы, пороги 0/100
│   │   ├── deckSelector.ts        # 7-уровневый пайплайн выбора карт (Tier 0 → Tier 6)
│   │   ├── newsGenerator.ts       # Реактивные строки Breaking News и Вирусного Эха
│   │   └── gameReducer.ts         # Чистые переходы: startRun, resolveSwipe, useTrump
│   ├── content/                   # МОДУЛЬНЫЙ КОНТЕНТ
│   │   ├── metrics.ts             # Народ (#3BE08A), Казна (#F5B82E), Сила (#FF4D6A), Техно (#42C5FF)
│   │   ├── characters.ts          # 10 IRL-архетипов + Алиса и Виталик
│   │   ├── chapters.ts            # 5 глав-эпох (2025–2035) и 4 стартовых лидера
│   │   ├── endings.ts             # 8 базовых + секретные концовки
│   │   ├── modifiers.ts           # Пассивные указы и Козыри
│   │   ├── headlines.ts           # Шаблоны Breaking News
│   │   └── decks/                 # core.ts + сюжетные арки (AI, тарифы/крипто, геополитика)
│   ├── pixel-art/                 # ПИКСЕЛЬ-АРТ ПАЙПЛАЙН (48x48)
│   │   ├── types.ts               # PixelMatrix, Palette, Expression, CharacterRig
│   │   ├── palettes.ts            # Скин-тоны с hue-shifting, фракционные палитры
│   │   ├── layers/                # backdrops, bodies, faces, hairAndProps, fx (+ deepfake glitch)
│   │   ├── rigs.ts                # Сборка 10 IRL-персонажей из слоёв
│   │   ├── icons.ts               # 16x16 иконки 4 шкал, указов, козырей и UI
│   │   ├── renderer.ts            # Композитор 48x48 + кэш OffscreenCanvas + PNG fallback
│   │   └── PortraitCanvas.tsx     # RAF-анимация дыхания, моргания и реакции на свайп
│   ├── ui/                        # МОБИЛЬНЫЙ 9:16 ИНТЕРФЕЙС
│   │   ├── layout/PhoneShell.tsx
│   │   ├── hud/                   # TopMetricsBar, NewsTicker, BottomBar
│   │   ├── card/                  # SwipeCardStage, SwipeCard, useSwipePhysics
│   │   └── screens/               # TitleScreen, LeaderSelectScreen, LegacyScreen, ArchiveModal
│   ├── audio/
│   │   ├── soundEngine.ts         # Процедурный Web Audio синтезатор (0 MP3)
│   │   └── presets.ts             # 9 SFX пресетов
│   ├── platform/
│   │   ├── haptics.ts             # Capacitor Haptics → navigator.vibrate → noop
│   │   └── viewport.ts            # Safe area / lock portrait / prevent pull-to-refresh
│   └── store/
│       └── useGameStore.ts        # Zustand + localStorage persistence
├── tests/
│   ├── engine.test.ts
│   └── deckSimulation.test.ts     # 1000 рандомных прогонов колоды
├── capacitor.config.ts
├── vite.config.ts
└── package.json
```

---

## 2. Мобильный UI/UX 9:16 (сверху вниз)

- **На мобиле / PWA:** `100dvh × 100vw`, `overscroll-behavior: none; touch-action: none` на сцене карты, учёт `env(safe-area-inset-*)`.
- **На ПК:** центрированный фрейм `max-width: 430px; height: min(100dvh, 880px); aspect-ratio: 9 / 16` с подсказкой `← / →` снаружи рамки.

```text
┌────────────────────────────────────┐  ← Safe Area Top
│  [•]      [●]      [ ]      [•]    │  1. TOP METRICS BAR (~13%)
│ [Народ] [Казна]  [Сила]  [Техно]   │     4 вертикальные 16×16 шкалы
│  ████     ███░     ████     ██░░   │     + preview-точки влияния
├────────────────────────────────────┤
│ [LIVE] #БотГейт растёт (⏳2) • ... │  2. NEWS TICKER & CONTROLS (~6%)
│ НЕД. 18 · МАЙ 2026       [🔊] [☰] │     Бегущая строка + дата + меню
├────────────────────────────────────┤
│  «Рынки в панике. Советник требует │  3A. PROMPT BOX (~16%)
│   напечатать 2 трлн и раздать их   │      2–4 строки, без перекрытия лица
│   стартапам в сфере ИИ.»           │      + бейдж (КРИЗИС / ВЫБОРЫ / ЦЕПЬ)
├────────────────────────────────────┤
│     ┌────────────────────────┐     │  3B. SWIPE CARD STAGE (~46%)
│     │ ┌────────────────────┐ │     │      Плашка выбора при наклоне
│     │ │  ОДОБРИТЬ ЭМИССИЮ  │ │     │      (защёлкивается на пороге)
│     │ └────────────────────┘ │     │
│     │    [ 48×48 PIXEL ]     │     │      Анимированный IRL-портрет
│     │    [ IRL PORTRAIT]     │     │      реагирует на swipeProgress!
│     │    [  (REACTIVE) ]     │     │
│     └────────────────────────┘     │      Снизу — рубашка следующей карты
├────────────────────────────────────┤
│  МАРКУС ИКС            [ТЕХНО-БОСС]│  4. BOTTOM BAR (~19%)
│  СРОК: 4 МЕС.  [У1] [У2] │ [КОЗЫРЬ]│     Имя, срок, 3 указа + активный Козырь
└────────────────────────────────────┘  ← Safe Area Bottom
```

### Ключевые UX-механики
- **Верхняя панель (`TopMetricsBar`):** 4 иконки `16×16` (`×2 = 32×32px`) с шагом заполнения `5%`. Над затронутыми шкалами при `|progress| > 0.15` выезжают нейтральные точки (`4×4` / `7×7` / `10×10` ромб). При опасном крае (`<= 15` / `>= 85`) — красная пульсация `#FF2E4C`. После свайпа — `350ms` вспышка `▲`/`▼`.
- **Бегущая строка (`NewsTicker`):** слева мини-аватар выбранного героя (`20×20`), бейдж `LIVE` (`КРИЗИС` при активной дуге), GPU-marquee (`translate3d`) с реактивными новостями и стадиями `DelayedEvent`.
- **Нижняя панель (`BottomBar`):** имя и фракция говорящего персонажа, счётчик срока, постоянный компактный чип **Баффа Лидера** (тап открывает тултип, не занимает 3 слота Указов), до `3` чипов активных Указов и кнопка активного **Козыря** с радиальным/пиксельным индикатором КД.
- **Физика дуги карты (`useSwipePhysics`):**
  - `transform-origin: 50% 138%`, `rotation = clamp(dx / 14, -18, 18) deg`, `dy = |dx| * 0.11`.
  - Deadzone: `16px`. Порог коммита: `30%` ширины (~`95px`) или флик `|velocityX| > 0.65 px/ms` при `|dx| > 45px`.
  - Spring-возврат: `stiffness = 320, damping = 24, mass = 1`.
  - Вылет при коммите: `±140%` ширины, `±34deg`, `220ms`; следующая карта поднимается (`scale 0.94 → 1.0`) с 3D-флипом (`rotateY 180° → 0°`, `200ms`).
  - Клавиатура: `←`/`→` (`A`/`D`) для наклона, повтор или `Enter`/`Space` для подтверждения.
- **Экран выбора героя (`LeaderSelectScreen.tsx`):**
  ```text
  ┌────────────────────────────────────┐
  │       ВЫБЕРИ ГЛАВУ ГОСУДАРСТВА     │  Заголовок + счётчик (6 / 10)
  │    ‹   [  48×48 PIXEL HERO  ]  ›   │  Свайп-карусель портретов
  │        РОНАЛЬД ГОЛД · СТАРТ        │  (закрытые — силуэт + замок)
  ├────────────────────────────────────┤
  │  Народ 60  Казна 60  Сила 45  Техно 35 │  4 стартовые полоски (Σ=200)
  ├────────────────────────────────────┤
  │ ★ БАФФ: «Искусство Сделки»         │  Яркая плашка пассивного баффа
  │   +25% к плюсам Казны; тарифы не   │  (у закрытого — условие открытия)
  │   бьют по Народу при выборе        │
  │ ⚡ КОЗЫРЬ: «Мега-тариф» (КД 10)    │  Чип активного Козыря
  │   🤝 Маркус Икс (+1) · ⚔ Вэй (-1)  │  Стартовые отношения
  ├────────────────────────────────────┤
  │      [  ВОЗГЛАВИТЬ СТРАНУ  ]       │  Крупная кнопка старта
  └────────────────────────────────────┘
  ```
- **Экраны `LegacyScreen` и `ArchiveModal`:** экран поражения стилизован под экстренную газету / push-уведомление с портретом *выбранного* героя, титулом эпохи и 1-тап кнопкой «НОВЫЙ СРОК»; архив — 3 вкладки (*Персонажи*, *Концовки*, *Хроника*).

---

## 3. Пиксель-арт пайплайн (`48×48`)

- **Разрешение:** портрет `48×48` (масштаб `×6` = `288px` или `×7` = `336px`, `image-rendering: pixelated; crisp-edges`). Иконки HUD — `16×16`.
- **Гибридный рендерер:** процедурные ASCII-слои (кэшируются в `OffscreenCanvas`, ~0.3ms) + опциональный `externalSpriteUrl` (240×48 PNG-спрайтшит из Aseprite на 5 эмоций) без изменения UI.

```ts
export type Expression = 'neutral' | 'approve' | 'reject' | 'shock' | 'smug';

export interface CharacterRig {
  id: string;
  externalSpriteUrl?: string; // PNG 240x48 (5 кадров), если задан — заменяет слои
  backdrop: BackdropId;       // 'office' | 'market' | 'servers' | 'tv_studio' | 'bunker' | 'summit'
  palette: {
    skin: [string, string, string, string];
    suit: [string, string, string];
    accent: string;
    hair: [string, string, string];
    bgTint: string;
  };
  layers: {
    body: BodyId;
    head: HeadId;
    hair: HairId;
    accessories: AccessoryId[];
    fx?: FxId;
  };
}
```

- **Живая анимация и реакция на свайп:**
  - *Idle:* дыхание (`1px` с задержкой `150ms` на волосах/аксессуарах), случайное моргание (`2.5–5.5с`, длительность `120ms`), анимированный фон (свечи биржи, диоды серверной, `ON AIR`).
  - *Swipe:* при `|progress| > 0.15` зрачки следят за картой (`±1px`); при `|progress| > 0.30` переключается эмоция (`approve`/`smug` + блик на очках, `reject` + венка гнева, `shock` + капля пота) + лёгкий `±1px` параллакс головы.
  - *Дипфейк-глитчи (Глава III+) и Self-Deepfake:* опциональный оверлей `deepfakeArtifact` добавляет 6-й палец, сбитый цвет глаз или мигающий 2px-глитч на аксессуаре — может накладываться на **любой `CharacterRig`**, включая портрет самого выбранного игрока при звонке-подделке (`allowSelfDeepfake`).

### Палитра и CRT
- **Hue-Shifted Dark:** фон `#0C0E17`, карточка `#151928`, вторичная панель `#1D2338`, рамка `#2F3A59`, текст `#F2F4FA`, вторичный `#8F9BB8`.
- **Шкалы:** Народ `#3BE08A`, Казна `#F5B82E`, Сила `#FF4D6A`, Техно `#42C5FF`. Опасность / Breaking News: `#FF2A4B`.
- **CRT-scanlines (`opacity: 0.08`, шаг `3px`)** накладываются **только на окно портрета**, никогда поверх текста. Есть тумблер в настройках.

### Типографика (проверена поддержка кириллицы)

| Шрифт | Кириллица | Роль |
| :--- | :---: | :--- |
| **`Pixelify Sans`** (400–700) | ✅ Да | Основной UI-шрифт: имена, плашки выбора, заголовки, кнопки |
| **`Press Start 2P`** | ✅ Да | Акцентный 8-bit: логотип, штампы (`ИМПИЧМЕНТ`), рекорды |
| **`Tiny5`** | ✅ Да | Микро-HUD: бейджи фракций, теги указов, счётчики, `LIVE` |
| **`Inter` / `JetBrains Mono`** | ✅ Да | Основной текст дилеммы на карте (`15–16px`, лёгкое чтение) |
| **`Handjet`** | ✅ Да | Опционально для LED-бегущей строки Breaking News |
| **`Silkscreen`, `VT323`** | ❌ Нет | Исключены (нет кириллицы) |

---

## 4. Game Feel, процедурный Web Audio и Haptics

- **Тактильные эффекты:** подъём карты (`scale 1.02`), механическая защёлка порога (`|progress| = 1.0`, `scale 1.04` pulse), Hit-Stop `40ms` + Screen Shake (`4px`, `240ms`) при `|delta| >= 18`, красный пульс краёв (~80 BPM) при шкале `<= 15` или `>= 85`.
- **Web Audio (`src/audio/soundEngine.ts`, 0 внешних MP3, `resume()` на первый `pointerdown`):**
  1. `cardPick` (bandpass-шум `18ms`)
  2. `thresholdTick` (triangle `880→1320Hz`, `25ms`)
  3. `cardSwipe(dir)` (pink-noise свист `110ms` + слайд)
  4. `cardFlip` (`140→55Hz` шлепок + шум)
  5. `statShift(up, big)` (8-bit интервал вверх/вниз)
  6. `breakingNews` (3 телеграфных импульса `square 1046Hz`)
  7. `criticalPulse` (тихий пульс `58→36Hz`)
  8. `milestoneFanfare` (арпеджио `C5–E5–G5–C6`)
  9. `gameOverMarch(type)` (сатирическая минорная тема `1.2s`)
- **Haptics (`src/platform/haptics.ts`):** Capacitor Haptics → `navigator.vibrate` → noop:
  - Захват: `Light / 8ms` · Защёлка порога: `Medium / 15ms` · Коммит: `Light / 12ms` · Кризис: `Warning / [20,35,20]` · Свержение: `Error / [60,45,110]`.

---

## 5. План MVP (Фаза 1 — вертикальный срез)

1. **Шаг 1.1 — Каркас и 9:16 Shell:** Vite 6 + React 19 + TS + Tailwind + Zustand + Vitest + VitePWA + `@fontsource/*`, `PhoneShell`, `capacitor.config.ts`, `platform/haptics.ts`.
2. **Шаг 1.2 — Чистый движок и тесты:** `engine/*`, PRNG, 7-уровневый селектор, 1000 автосимуляций колоды (`npm test` зелёный, без софтлоков).
3. **Шаг 1.3 — Пиксель-арт `48×48`:** рендерер + кэш + `externalSpriteUrl`, 5–6 фонов, 10 IRL-архетипов (5 эмоций + дыхание + моргание + зрачки), `16×16` иконки HUD.
4. **Шаг 1.4 — Свайп, HUD, звук и сок:** `useSwipePhysics` без re-render, `TopMetricsBar`, `NewsTicker`, `SwipeCardStage`, `BottomBar`, 9 SFX, Haptics, Screen Shake.
5. **Шаг 1.5 — Экран выбора героя, контент-пак и экраны:** `LeaderSelectScreen` (карусель 10 IRL-героев: 6 стартовых + 4 открываемых с силуэтами, стартовыми отношениями, уникальными баффами выбора и Козырями), **50–60 карт** (включая 3 сюжетные арки, Self-Exclusion и дипфейк-карты / Self-Deepfake), 6–8 указов, 8 базовых + 2–3 секретные концовки, `TitleScreen`, `LegacyScreen`, `ArchiveModal`, проверка на `390×844` и `360×640`.
