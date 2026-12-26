# Промпты для Google Flow Music (Lyria) — фоновая музыка «Свайпократии»

Игра автоматически подхватывает опциональные MP3-треки из папки `public/audio/`. Никакие правки в коде не нужны: достаточно положить готовые файлы по указанным путям. Если файлов нет (или они не загрузились), «Свайпократия» бесшовно и без ошибок использует встроенный процедурный Web Audio эмбиент.

## Куда сохранять файлы

- `d:\swipocracy\public\audio\bgm_calm.mp3` — основной трек для состояний `calm` и `tension` (также служит фолбэком для `war`, если `bgm_war.mp3` отсутствует).
- `d:\swipocracy\public\audio\bgm_war.mp3` — напряжённый трек для состояния `war` (при входе в войну игра делает мягкий кроссфейд ~0.8 с).

> Совет: после генерации лучше экспортировать/перекодировать в MP3 128–192 kbps (стерео, 44.1 kHz) и аккуратно проверить стык начала и конца на бесшовный цикл. Во время озвученных кат-сцен музыка автоматически приглушается до ~20% от базовой громкости.

---

## 1. `bgm_calm.mp3` — Тёмное бархатное таро и камерная дипломатия

Вставьте этот промпт в **Google Flow Music (Lyria)**:

```text
Dark satirical velvet tarot and diplomatic chamber music, seamless looping instrumental background track, ~90 seconds. Subtle baroque harpsichord motifs, warm muted cello drone, delicate plucked strings (lute/pizzicato), faint warm vinyl crackle texture. Intimate candlelit palace council atmosphere, slightly ironic and aristocratic yet restrained and hypnotic, never overly dramatic or distracting. Slow steady tempo (~74 BPM), minor key, warm low-mid mix with soft highs, no vocals, no choir, no sudden loud hits, seamless loopable ending matching the opening bar.
```

---

## 2. `bgm_war.mp3` — Военный штаб и приглушённая напряжённая перкуссия

Вставьте этот промпт в **Google Flow Music (Lyria)**:

```text
Tense geopolitical war-room and frontline suspense music, seamless looping instrumental background track, ~90 seconds. Restrained rhythmic low percussion (muted timpani, soft frame drums, distant snare pulse), ominous low brass swells, brooding cinematic cello and viola ostinato, subtle metallic clockwork ticking. Serious strategic pressure and high-stakes diplomacy at the edge of conflict, tightly controlled dynamics so it sits cleanly under UI sounds and dialogue, no vocals, no choir, no bombastic trailer drops. Moderate pulsing tempo (~92 BPM), dark minor key, seamless loopable ending matching the opening bar.
```
