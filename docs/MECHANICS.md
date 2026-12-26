# Игровые системы и механики: «СВАЙПОКРАТИЯ» (SWIPOCRACY)

Полная спецификация баланса, современных механик сверх классического *Reigns*, математики выбора карт и TypeScript/JSON-схемы движка.

---

## 1. Четыре базовые шкалы и 8 состояний краха

В мире 2020–2030-х роль классической «Церкви» (монополии на правду и идеологию) заняли **Бигтех, Алгоритмы и Медиа**.

| Ключ (`MeterKey`) | Название | Цвет | Пиксель-иконка (`16×16`) | За что отвечает |
| :--- | :--- | :---: | :--- | :--- |
| `public` | **Народ** | `#3BE08A` | Силуэт толпы / Сердце | Доверие граждан, уровень жизни, рейтинг, соцсети, мемы |
| `economy` | **Казна** | `#F5B82E` | Монета / Биржевой график | Бюджет, инфляция, инвестклимат, корпорации, налоги, валюта |
| `security` | **Сила** | `#FF4D6A` | Щит / Дрон-радар | Армия, полиция, спецслужбы, границы, кибероборона |
| `tech` | **Техно** | `#42C5FF` | Микрочип / Глаз-спутник | Бигтех, ИИ, соцсети, инфополе, дата-центры, связь |

Обе крайности (`<= 0` и `>= 100`) вызывают одно из **8 уникальных свержений** (полные тексты эпитафий — в [CONCEPT.md](CONCEPT.md)):
- `public`: `0%` → «Отмена в прямом эфире» | `100%` → «Залюблен до мавзолея»
- `economy`: `0%` → «С молотка за $1» | `100%` → «Золотой парашют»
- `security`: `0%` → «Республика ЧВК» | `100%` → «Лебединое озеро в 4K»
- `tech`: `0%` → «Великий Блэкаут» | `100%` → «Замещён патчем v2.0»

---

## 2. Базовый цикл свайпа и система предпросмотра (Telegraphing)

- **Порог подтверждения свайпа:** смещение карты на `30–35%` ширины (или быстрый флик). До отпускания карта пружинно возвращается в центр.
- **Точки предпросмотра над 4 шкалами** (знак `+`/`-` по умолчанию скрыт):
  - **Нет точки:** `Δ = 0`.
  - **Малая точка (`small`, 4–5px):** умеренный эффект `|Δ| ∈ [1, 10]`.
  - **Средняя / большая точка (`large`, 7–9px):** сильный эффект `|Δ| ∈ [11, 20]`.
  - **Пульсирующее кольцо (`critical`):** экстремальный сдвиг `|Δ| > 20` **или** прогнозируемый выход шкалы в летальную зону (`<= 5` / `>= 95`). Если шкала уже `<= 15` или `>= 85` и затронута текущим наклоном — точка и рамка пульсируют красным (`#FF2E4C`).
- **Режимы «Тумана Медиа» (`FogMode`):**
  - `none` — стандартные точки размера влияния.
  - `magnitude_hidden` — вместо размера мигает `?` (видно *какие* шкалы задеты, но не сила; дебафф «Инфошум» или враждебная Разведка).
  - `full_fog` — `?` над всеми 4 шкалами (дипфейки, «чёрные лебеди», кибератаки).
  - `sign_revealed` — режим «Инсайдер» (от Козыря «Инсайдерский бриф» или пассивки): точки окрашены зелёным/красным со стрелкой `↑`/`↓`.
- **Микро-сигналы на карте при наклоне:**
  - `⏳` рядом с репликой выбора: посеет отложенное последствие в Ленту Новостей.
  - `▲` / `▼` у портрета: изменит лояльность текущего персонажа.

---

## 3. Пять современных механик сверх классического *Reigns*

### 3.1. Лента Новостей и «Вирусное Эхо» (`DelayedEvent`)
Решения современного мира бьют не сразу, а через инфополе:
- Выбор может положить событие в очередь `delayedEvents` с таймером `2–5` ходов.
- Пока тикает таймер, оно «прогревается» в верхней бегущей строке (`NewsTicker`):
  - *Ход +1:* `Слухи: журналисты нашли офшор министра...`
  - *Ход +2:* `ТРЕНД: #ОфшорГейт набрал 15M просмотров (⏳1)`
  - *Ход +3:* Форсированно вылетает карта расплаты (или мгновенный удар по шкалам).
- **Медиа-шторм:** если `2+` негативных эха созревают в один ход, их эффекты усиливаются на `×1.35`.
- **Перебивка повестки (`cancelEvent`):** скандальные ходы или Козырь «Стрим из бункера / Инфоповод-приманка» снимают активное событие с тегом `scandal`.

### 3.2. Круг Влияния: Лояльность IRL-персонажей (`-3 .. +3`)
- У каждого из 10 ключевых персонажей есть скрытая/карточная шкала лояльности `-3..+3` (не засоряет верхний HUD — показывается только на его карте).
- **Союзник (`+3`):** открывает выгодные карты и даёт одноразовую **«Страховку союзника»** от смертельного края своей шкалы (например, Мадам Кристина спасает `economy <= 0` до `15` ценой падения `public -15` и сброса лояльности в `0`).
- **Враг (`-3`):** запускает срочную **арку саботажа** (`betrayalCardId`: слив дипфейка, отзыв кредитов, попытка импичмента или заговор генералов).

### 3.3. Цикл Выборов и Кризисные Саммиты
- **Выборный цикл (каждые 48 ходов = 4 года):** 1 ход = 1 месяц. На ходах `45–48` (`93–96`, ...) запускается 4-карточная **Предвыборная гонка** (Дебаты → Компромат → Главная реформа → День голосования). Победа требует `public >= 40` **или** админресурса (`tech >= 65` / `security >= 65`) ценой дебаффа *«Спорный мандат»* (`public -2` каждые 3 хода).
- **Кризисы и Саммиты (3–5 карт подряд):** мини-дуги (*«Крах криптобиржи»*, *«Саммит G-Next»*, *«Бунт нейросети»*, *«Энергокризис»*) со счётчиком **Эскалации (`0/3`)**. Успешное закрытие даёт постоянный Указ-бафф и очки Наследия; `3/3` — жёсткий штраф или свержение.

### 3.4. Стол Указов (`Modifier`), постоянный Бафф Лидера и активный Козырь (`TrumpCard`)
- **Постоянный слот «Бафф при выборе» (`selectionBuffModifierId`):** у каждого из 10 играбельных IRL-героев свой пассивный бафф, активный с 1-го хода и **не занимающий** 3 слота обычных Указов (например, *«Искусство Сделки»*, *«Владелец Алгоритма»*, *«Стратегия на 100 лет»*, *«Сквозное шифрование»*, *«Режим тишины»*, *«Вирусный Охват»*, *«Ключевая ставка»*, *«Нейро-прогноз»*, *«Сила Улицы»*, *«Телеметрия данных»*). Полные описания — в [CONCEPT.md](CONCEPT.md).
- **До 3 пассивных Указов:** например, *«Фабрика ботов»* (падения `public` `-25%`, но `+2 tech`/ход и риск слива), *«Офшорная подушка»* (при `economy <= 15` разово поднимает до `30`, затем запускает *«Офшорный слив»*).
- **1 слот активного Козыря** (тап до свайпа, индивидуальный КД `8–11` ходов у каждого из 10 героев):
  - **Рональд Голд — «Мега-тариф»** (КД 10): `+14` Казны (или `12` к центру, если `> 75`), `-1` лояльность иностранного лидера.
  - **Маркус Икс — «Шитпост в Птичке-Х»** (КД 8): отменяет `1` активный скандал (`cancelEvent` по тегу `scandal`), `+8` Техно.
  - **Председатель Вэй — «Долгий план»** (КД 10): на `3` хода включает режим **«Инсайдер»** (знаки `↑`/`↓`).
  - **Павел Шифр — «Ледяная купель»** (КД 9): снимает `1` дебафф или откладывает карту на `5` ходов без штрафа по Народу.
  - **Генерал Борис Громов — «Красная папка (Вето)»** (КД 10): откладывает карту на `5` ходов, `+6` Силы, `-6` Техно.
  - **Джимми Хайп — «Челлендж на $1,000,000»** (КД 9): `-10` Казны → `+16` Народа и сброс таймера `1` негативного Эха.
  - **Мадам Кристина — «Экстренный транш»** (КД 10): тянет самую опасную шкалу на `14` пунктов к центру (`50`), `-6` Народа.
  - **Сэмми Оракул — «Выкатить патч vNext»** (КД 11): смягчает все дельты текущего выбора на `50%`, `+8` Техно.
  - **Фрейя Норд — «Глобальная забастовка»** (КД 10): `-12` Казны и снимает `1` уровень эскалации активного Кризиса.
  - **Лукас Линк — «Симуляция в VR»** (КД 11): мгновенно меняет текущую карточку на новую без траты хода и штрафов.

### 3.5. Детектор Дипфейков (Глава III+), Self-Deepfake и «Архив Истории»
- **Детектор Дипфейков:** начиная с Главы III (~1 из 5 карт) приходят поддельные карточки, отмеченные визуальным артефактом прямо на `48×48` пиксельном портрете (6 пальцев, сбитый цвет глаз, 2-пиксельный глитч аксессуара, подозрительный логин). Внимательный отказ приносит бонус `tech`/`security` (у Павла Шифра — **двойной бонус** и текстовая подсказка); ошибка — тяжёлый штраф по шкалам.
- **Self-Deepfake (звонок от самого себя):** даже если выбранный герой исключён из обычных карт, в Главе III+ может позвонить **дипфейк *вас самих*** (`allowSelfDeepfake: true`) с наложенным `deepfakeArtifact` поверх вашего же портрета.
- **Мета-прогрессия «Архив Истории»:** сохраняет галерею открытых концовок (8 базовых + секретные), силуэты встреченных IRL-персонажей, рекорды, очки Наследия (`legacyPoints`), счётчик разоблачённых дипфейков (`deepfakesCaught`), разблокировку **4 закрытых героев** (Мадам Кристина, Сэмми Оракул, Фрейя Норд, Лукас Линк), 5 глав/эпох и доп. карт-паков. 3 мини-квеста на забег дают постоянное расширение колоды.

---

## 4. Математическая модель баланса и алгоритм выбора карт

### 4.1. Экономика чисел
- **Диапазон шкал:** `[0, 100]`, старт суммы 4 шкал для любого лидера `= 200`.
- **Градация дельт:** малая `±5..±10` (эталон `±7`), большая `±12..±18` (эталон `±15`), критическая `±20..±26`.
- **Инвариант компромисса:** средняя сумма дельт обычного выбора `∑Δ ∈ [-8, +4]`. Ни один выбор не может строго доминировать над другим без скрытой цены (`DelayedEvent`, `Modifier`, лояльность).

### 4.2. Динамическая сложность по годам
Для хода `turn >= 1` и `year = Math.floor((turn - 1) / 12) + 1`:
- **Множитель волатильности:**
  $$M_{\text{vol}}(\text{turn}) = 1.0 + \min\left(0.65,\ 0.08 \cdot (\text{year} - 1)\right)$$
  *(Год 1: `×1.00`, Год 4: `×1.24`, Год 6: `×1.40`, кап `×1.65`.)*
- **Итоговый сдвиг:** `effectiveDelta = clamp(Math.round(baseDelta * M_vol * chapterVol * modifierMult), -35, 35)`.
- **Давление кризисов:** ходы `1..6` — «медовый месяц» (`P_crisis = 0`). Далее при `turnsSinceLastCrisis >= 6`:
  $$P_{\text{crisis}} = \text{clamp}\left(0.05 + 0.035 \cdot (\text{turnsSinceLastCrisis} - 6),\ 0,\ 0.45\right)$$
- **Анти-болото:** при всех 4 шкалах в `[35, 65]` дольше 8 ходов подряд тег `polarizing` получает вес `×1.8`. При входе любой шкалы в `<= 20` или `>= 80` карты, двигающие её, получают `×1.35`.

### 4.3. Строгий порядок расчёта хода (`resolveSwipe`)
1. Применить `Choice.effects` с учётом `M_vol` и `Modifier.deltaMultipliers`.
2. Применить `perTurnEffects` активных модификаторов; уменьшить `durationTurns`, убрать истекшие.
3. Проверить спасательные триггеры (`onThresholdTriggers`) и «Страховку союзника» *(до проверки смерти)*.
4. Зажать шкалы в `[0, 100]`. Проверить `meter <= 0 || meter >= 100` (при пробое нескольких шкал выбирается наибольший overshoot → `status = 'dying'`, карта свержения в `forcedQueue`).
5. Если жив: `turn += 1`, уменьшить `trumpCooldown`, обновить тикер `delayedEvents` и применить `instantEffects` созревших событий (повторно шаги 3–4), на ходе `electionIntervalTurns - 3` запустить 4-карточные Выборы.
6. Выбрать следующую карту алгоритмом `pickNextCard`.

### 4.4. Приоритетный пайплайн `pickNextCard` (PRNG `mulberry32`)

| Уровень | Источник | Правило |
| :--- | :--- | :--- |
| **Tier 0** | `DEATH_RESOLUTION` | При `status === 'dying'` мгновенно выдаётся карта концовки. |
| **Tier 1** | `FORCED_CHAIN` | `forcedQueue` (`nextCardId`), шаг Выборов или активного Кризиса. |
| **Tier 2** | `DUE_DELAYED_EVENTS` | Созревшие `delayedEvents` (`triggerTurn <= turn` и есть `payloadCardId`), макс. 1 за ход. |
| **Tier 3** | `URGENT_TRIGGER` | Сюжетные карты с `urgent: true` при выполненных условиях (лояльность `±3`, флаг). |
| **Tier 4** | `CRISIS_START` | Если нет активного кризиса, `turn > 6` и сработал `P_crisis`. |
| **Tier 5** | `WEIGHTED_RANDOM_DECK` | Фильтрация (`chapterIds`, `minTurn/maxTurn`, `conditions`, `oncePerRun`, `cooldownTurns = 18`) и вес: `W = W_base * M_char * M_unseen * M_tension * M_fairness`. |
| **Tier 6** | `FALLBACK_EVERGREEN` | 12–15 «вечных» карт без жёстких условий (сортировка по самому старому `lastSeenTurn`). Гарантирует отсутствие пустой колоды. |

Множители Tier 5:
- `M_char = 0.15`, если `card.characterId === lastCharacterId` (защита от одного персонажа подряд).
- `M_unseen = 1.6`, если карты ещё нет в `metaState.seenCardIds`.
- `M_fairness` (**анти-нечестный мат**): если **оба** выбора убивают игрока прямо сейчас, при `turn <= 24` вес умножается на `0.05`.

**Правило `Self-Exclusion & Self-Deepfake` и старт отношений (`startRun`):**
- При `startRun(leaderId)` стартовые шкалы берутся из `PlayableLeaderConfig.startingMeters` (сумма `= 200`), в `activeModifiers` вешается постоянный `selectionBuffModifierId`, выдаётся `startingTrumpId`, а словарь `loyalty` заполняется базовыми значениями с наложением `initialLoyaltyOverrides` (`+1` союзник / `-1` соперник).
- На **Tier 5 и Tier 6** карты с `card.characterId === state.leaderId` исключаются (кроме `card.kind === 'deepfake'` с `allowSelfDeepfake: true` — звонок от дипфейка *вас самих*!).
- На обязательных сюжетных картах (**Tier 1 / Tier 2 / Tier 3**) при совпадении `card.characterId === state.leaderId` и не-дипфейк карте, рендер автоматически подставляет `card.substituteCharacterId ?? 'char_alisa'`.

---

## 5. TypeScript и JSON-схема данных (`src/engine/types.ts`)

```ts
export type MeterKey = 'public' | 'economy' | 'security' | 'tech';
export type MeterState = Record<MeterKey, number>;
export type MeterDelta = Partial<Record<MeterKey, number>>;

export type FogMode = 'none' | 'magnitude_hidden' | 'full_fog' | 'sign_revealed';
export type SwipeDirection = 'left' | 'right';
export type ComparisonOp = 'lt' | 'lte' | 'eq' | 'gte' | 'gt' | 'neq';
export type Expression = 'neutral' | 'approve' | 'reject' | 'shock' | 'smug';

/* 1. CONDITIONS (JSON AST) */
export type Condition =
  | { type: 'meter'; meter: MeterKey; op: ComparisonOp; value: number }
  | { type: 'flag'; flag: string; expected: boolean | string | number }
  | { type: 'loyalty'; characterId: string; op: ComparisonOp; value: number }
  | { type: 'hasModifier'; modifierId: string; expected: boolean }
  | { type: 'turn'; op: ComparisonOp; value: number }
  | { type: 'term'; op: ComparisonOp; value: number }
  | { type: 'chapter'; chapterId: string }
  | { type: 'leader'; leaderId: string }
  | { type: 'and'; conditions: Condition[] }
  | { type: 'or'; conditions: Condition[] }
  | { type: 'not'; condition: Condition };

/* 2. EFFECTS */
export type Effect =
  | { type: 'meter'; deltas: MeterDelta; ignoreScaling?: boolean }
  | { type: 'setFlag'; flag: string; value: boolean | string | number }
  | { type: 'loyalty'; characterId: string; delta: number }
  | { type: 'addModifier'; modifierId: string; durationOverride?: number }
  | { type: 'removeModifier'; modifierId: string }
  | {
      type: 'scheduleEvent';
      eventId: string;
      delayTurns: number;
      priority?: number;
      tags?: string[];
      tickerStages: string[];
      payloadCardId?: string;
      instantEffects?: Effect[];
    }
  | { type: 'cancelEvent'; byEventId?: string; byTag?: string }
  | { type: 'newsTicker'; headline: string; tone?: 'neutral' | 'alert' | 'meme' }
  | { type: 'startCrisis'; crisisId: string }
  | { type: 'advanceCrisis'; escalationDelta: number; progressDelta?: number }
  | { type: 'resolveCrisis'; outcome: 'success' | 'fail' }
  | { type: 'grantTrump'; trumpId: string; charges?: number }
  | { type: 'unlockMeta'; kind: 'ending' | 'chapter' | 'leader' | 'cardPack'; id: string }
  | { type: 'endRun'; endingId: string; isVictory?: boolean };

/* 3. CARDS & CHOICES */
export interface Choice {
  label: string;                // <= 42 символов
  tone?: 'populist' | 'hawk' | 'tech' | 'cynical' | 'diplomatic';
  emotion?: Expression;         // реакция пиксельного лица при наклоне
  effects: Effect[];
  nextCardId?: string;          // Tier 1
  showEchoHint?: boolean;       // иконка ⏳ при наклоне
  previewOverride?: Partial<Record<MeterKey, 'none' | 'small' | 'large' | 'critical' | 'hidden'>>;
  sfxId?: string;
}

export type CardKind =
  | 'standard'
  | 'story'
  | 'delayed_payoff'
  | 'crisis'
  | 'election'
  | 'character_climax'
  | 'deepfake'
  | 'death'
  | 'evergreen';

export interface Card {
  id: string;
  kind: CardKind;
  characterId: string;
  chapterIds: string[];         // ['*'] для любых глав
  tags: string[];
  prompt: string;               // 2–4 короткие строки (<= 150 симв.)
  left: Choice;
  right: Choice;
  conditions?: Condition[];
  weight: number;
  cooldownTurns?: number;       // по умолчанию 18
  minTurn?: number;
  maxTurn?: number;
  oncePerRun?: boolean;
  onceEver?: boolean;
  urgent?: boolean;             // Tier 3
  crisisId?: string;
  fogOverride?: FogMode;
  deepfakeArtifact?: 'extra_finger' | 'eye_mismatch' | 'accessory_glitch';
  substituteCharacterId?: string; // замена персонажа, если выбран тот же герой (дефолт 'char_alisa')
  allowSelfDeepfake?: boolean;    // разрешает звонок от дипфейка самого себя в Главе III+
}

/* 4. CHARACTERS, MODIFIERS, TRUMPS, CRISES, CHAPTERS */
export interface Character {
  id: string;
  name: string;
  role: string;
  archetypeNote: string;
  faction: 'tech' | 'finance' | 'military' | 'media' | 'street' | 'foreign';
  avatarSprite: string;
  primaryMeter: MeterKey;
  initialLoyalty: number;
  allySaveConfig?: {
    triggerMeter: MeterKey;
    triggerEdge: 'low' | 'high';
    restoreTo: number;
    costEffects: Effect[];
    headline: string;
  };
  betrayalCardId?: string;
  allyCardId?: string;
}

export interface ThresholdTrigger {
  meter: MeterKey;
  op: ComparisonOp;
  value: number;
  consumeOnTrigger: boolean;
  effects: Effect[];
  headline: string;
}

export interface Modifier {
  id: string;
  name: string;
  description: string;
  kind: 'policy' | 'debuff' | 'crisis_effect' | 'leader_passive';
  icon: string;
  durationTurns: number | null;
  perTurnEffects?: Effect[];
  deltaMultipliers?: Partial<Record<`${MeterKey}Positive` | `${MeterKey}Negative`, number>>;
  onThresholdTriggers?: ThresholdTrigger[];
  fogOverride?: FogMode;
  // Поля для уникальных баффов при выборе лидера:
  crisisEscalationBonus?: number;          // напр. +1 (Вэй: 4 вместо 3)
  policyDurationBonus?: number;            // напр. +3 хода к длительности Указов (Вэй)
  trumpCooldownDelta?: number;             // напр. -2 к КД Козыря (Маркус Икс)
  revealMeterSign?: MeterKey;              // напр. 'economy' — всегда видеть ↑/↓ (Кристина)
  electionAdminThresholdOverride?: number; // напр. 55 вместо 65 (Громов)
  deepfakeRewardMultiplier?: number;       // напр. 2.0 (Павел Шифр)
}

export interface TrumpCard {
  id: string;
  name: string;
  description: string;
  icon: string;
  cooldownTurns: number;
  maxCharges: number | null;
  actionType: 'skip_card' | 'apply_effects' | 'clear_negative_event' | 'reveal_fog';
  effects: Effect[];
}

export interface CrisisDefinition {
  id: string;
  name: string;
  chapterIds: string[];
  escalationMax: number;
  requiredSteps: number;
  startCardId: string;
  stepCardIds: string[];
  successEffects: Effect[];
  failEffects: Effect[];
  failEndingId?: string;
}

export interface Chapter {
  id: string;
  eraLabel: string;
  name: string;
  description: string;
  cardPackIds: string[];
  baseVolatilityMultiplier: number;
  electionIntervalTurns: number;
  themeAccentHex: string;
  unlockRequirement?: {
    minTermsSurvived?: number;
    minUniqueEndings?: number;
    minLegacyPoints?: number;
  };
}

export interface LeaderUnlockRule {
  kind: 'default' | 'terms_survived' | 'ending_id' | 'unique_endings' | 'reach_chapter' | 'deepfakes_caught' | 'any_of';
  value?: number | string;
  rules?: LeaderUnlockRule[];
}

export interface PlayableLeaderConfig {
  id: string;                              // совпадает с characterId из каста
  characterId: string;                     // ссылка на Character / CharacterRig
  title: string;                           // короткий титул на экране выбора
  unlockedByDefault: boolean;              // true для 6 стартовых, false для 4 открываемых
  unlockHint: string;                      // текст под силуэтом заблокированного героя
  unlockRule: LeaderUnlockRule;
  startingMeters: MeterState;              // сумма строго = 200
  selectionBuffModifierId: string;         // постоянный бафф при выборе (вне 3 слотов Указов)
  startingTrumpId: string;                 // уникальный активный Козырь
  initialLoyaltyOverrides: Record<string, number>; // +1 союзник, -1 соперник
}

/* 5. RUNTIME GAME STATE & META STATE */
export interface DelayedEvent {
  id: string;
  sourceCardId: string;
  createdTurn: number;
  triggerTurn: number;
  priority: number;
  tags: string[];
  tickerStages: string[];
  payloadCardId?: string;
  instantEffects?: Effect[];
}

export interface NewsItem {
  id: string;
  turn: number;
  headline: string;
  tone: 'neutral' | 'alert' | 'meme';
}

export interface ActiveModifierInstance {
  modifierId: string;
  remainingTurns: number | null;
  appliedTurn: number;
}

export interface ActiveCrisisState {
  crisisId: string;
  escalation: number;
  progress: number;
  usedStepCardIds: string[];
}

export interface GameState {
  runId: string;
  seed: number;
  prngState: number;
  status: 'playing' | 'dying' | 'ended';
  endingId: string | null;

  turn: number;
  term: number;
  chapterId: string;
  leaderId: string;

  meters: MeterState;
  flags: Record<string, boolean | string | number>;
  loyalty: Record<string, number>;
  allySaveUsed: Record<string, boolean>;

  activeModifiers: ActiveModifierInstance[];
  activeTrump: {
    trumpId: string;
    cooldownRemaining: number;
    chargesRemaining: number | null;
  } | null;

  delayedEvents: DelayedEvent[];
  newsFeed: NewsItem[];
  activeCrisis: ActiveCrisisState | null;
  completedCrisisIds: string[];
  turnsSinceLastCrisis: number;
  stagnationStreak: number;

  forcedQueue: string[];
  currentCardId: string | null;
  lastCharacterId: string | null;
  lastSeenTurn: Record<string, number>;
  playedCardIdsThisRun: string[];
}

export interface MetaState {
  legacyPoints: number;
  unlockedChapterIds: string[];
  unlockedLeaderIds: string[];
  unlockedCardPackIds: string[];
  discoveredEndingIds: string[];
  seenCardIds: string[];
  completedQuestIds: string[];
  deepfakesCaught: number;
  termsSurvived: number;
  bestTurnRecord: number;
  totalRuns: number;
}
```

### Пример JSON контент-пака (синхронизирован с кастом)

```json
{
  "chapter": {
    "id": "ch1_honeymoon",
    "eraLabel": "2025–2026",
    "name": "Медовый месяц и хайп",
    "description": "Первые обещания, раздача портфелей и битва за мемы.",
    "cardPackIds": ["pack_core_2025", "pack_bigtech_v1"],
    "baseVolatilityMultiplier": 1.0,
    "electionIntervalTurns": 48,
    "themeAccentHex": "#FF3B5C"
  },
  "characters": [
    {
      "id": "char_marcus_x",
      "name": "Маркус Икс",
      "role": "Техно-мессия, владелец соцсети «Птичка-Х»",
      "archetypeNote": "Пиксельный миллиардер в чёрной футболке с белой X и игрушечной ракетой",
      "faction": "tech",
      "avatarSprite": "sprites/chars/marcus_x.png",
      "primaryMeter": "tech",
      "initialLoyalty": 0,
      "allySaveConfig": {
        "triggerMeter": "tech",
        "triggerEdge": "low",
        "restoreTo": 20,
        "costEffects": [
          { "type": "meter", "deltas": { "economy": -14 }, "ignoreScaling": true }
        ],
        "headline": "Маркус Икс развернул спутниковую сеть за госдолг — блэкаут отменён!"
      },
      "betrayalCardId": "card_marcus_shadowban_coup",
      "allyCardId": "card_marcus_mars_alliance"
    }
  ],
  "modifiers": [
    {
      "id": "mod_bot_farm",
      "name": "Фабрика ботов",
      "description": "Смягчает падение Народа на 25%, но каждый ход качает Техно (+2) и грозит сливом.",
      "kind": "policy",
      "icon": "icons/mod_bots.png",
      "durationTurns": 8,
      "perTurnEffects": [
        { "type": "meter", "deltas": { "tech": 2 }, "ignoreScaling": true }
      ],
      "deltaMultipliers": {
        "publicNegative": 0.75
      }
    }
  ],
  "cards": [
    {
      "id": "card_marcus_algorithm_deal",
      "kind": "standard",
      "characterId": "char_marcus_x",
      "chapterIds": ["ch1_honeymoon", "ch3_algorithms"],
      "tags": ["bigtech", "media", "polarizing"],
      "prompt": "«Мой алгоритм подкрутит ленту перед выборами. Твой рейтинг взлетит, а мне нужен доступ к госреестру без проверок».",
      "weight": 55,
      "cooldownTurns": 24,
      "oncePerRun": true,
      "conditions": [
        { "type": "turn", "op": "gte", "value": 6 },
        { "type": "hasModifier", "modifierId": "mod_bot_farm", "expected": false }
      ],
      "right": {
        "label": "Заключить тайную сделку",
        "tone": "cynical",
        "emotion": "smug",
        "showEchoHint": true,
        "effects": [
          { "type": "meter", "deltas": { "public": 10, "tech": 14, "security": -8 } },
          { "type": "loyalty", "characterId": "char_marcus_x", "delta": 1 },
          { "type": "addModifier", "modifierId": "mod_bot_farm" },
          { "type": "setFlag", "flag": "marcus_data_access", "value": true },
          {
            "type": "scheduleEvent",
            "eventId": "evt_algorithm_leak",
            "delayTurns": 4,
            "priority": 80,
            "tags": ["scandal", "media"],
            "tickerStages": [
              "Слухи: странные аккаунты хвалят правительство в 3 часа ночи...",
              "УТЕЧКА: хакеры нашли следы Птички-Х в госреестре!",
              "ХЭШТЕГ #БотГейт стал №1 в мире!"
            ],
            "payloadCardId": "card_botgate_scandal"
          }
        ]
      },
      "left": {
        "label": "Отказать и назначить аудит",
        "tone": "hawk",
        "emotion": "reject",
        "effects": [
          { "type": "meter", "deltas": { "tech": -12, "economy": -6, "security": 8, "public": 6 } },
          { "type": "loyalty", "characterId": "char_marcus_x", "delta": -1 },
          {
            "type": "newsTicker",
            "headline": "Маркус Икс выложил мем про «динозавров у власти» — акции Птички-Х штормит.",
            "tone": "meme"
          }
        ]
      }
    }
  ]
}
```
