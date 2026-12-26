import { assetUrl } from '../utils/assetUrl';

export type VoicePitch = 'bass' | 'baritone' | 'mid' | 'bright' | 'quirky';
export type MusicMood = 'off' | 'calm' | 'tension' | 'war';

type BgmTrackId = 'calm' | 'war';

const BGM_URLS: Record<BgmTrackId, string> = {
  calm: assetUrl('audio/bgm_calm.mp3'),
  war: assetUrl('audio/bgm_war.mp3')
};

const BGM_BASE_VOLUME = 0.32;
const BGM_DUCKED_VOLUME = 0.07;
const BGM_CROSSFADE_SECONDS = 0.8;

const AMBIENT_TARGET_GAIN: Record<Exclude<MusicMood, 'off'>, number> = {
  calm: 0.028,
  tension: 0.032,
  war: 0.034
};

const CALM_PENTATONIC = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
const TENSION_PULSE_NOTES = [110.0, 130.81, 98.0, 123.47];

/**
 * Акустический гибридный движок в духе Reigns:
 * - шелест плотной бумаги при захвате/свайпе,
 * - мягкий деревянный щелчок на пороге,
 * - тёплая арфа / маримба на сдвиг шкал,
 * - фирменное «бормотание/интонация» персонажа при появлении карты,
 * - кинематографичный аккорд на концовку,
 * - опциональные MP3-треки (bgm_calm.mp3 / bgm_war.mp3) с кроссфейдом и приглушением,
 * - мягкий адаптивный процедурный эмбиент (calm / tension / war) как надёжный фолбэк.
 * Никаких 8-bit square/sawtooth пищалок!
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;
  private unlocked = false;

  // Состояние процедурного фонового эмбиента
  private musicEnabled = true;
  private musicMood: MusicMood = 'off';
  private musicDucked = false;
  private musicGain: GainNode | null = null;
  private musicFilter: BiquadFilterNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private patternTimer: number | null = null;
  private activePatternMood: Exclude<MusicMood, 'off'> | null = null;
  private patternStep = 0;
  private visibilityBound = false;

  // Состояние опционального MP3 BGM (чтение tracks.json, при отсутствии — фолбэк на HEAD)
  private bgmProbeStarted = false;
  private bgmAvailable: Record<BgmTrackId, boolean> = { calm: false, war: false };
  private bgmHasFailed: Partial<Record<BgmTrackId, boolean>> = {};
  private bgmElements: Partial<Record<BgmTrackId, HTMLAudioElement>> = {};
  private bgmFadeTimer: number | null = null;
  private activeBgmTrack: BgmTrackId | null = null;

  setMuted(muted: boolean) {
    this.muted = muted;
    this.syncMusicState(muted ? 0.2 : 0.45);
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    this.syncMusicState(enabled ? 0.6 : 0.25);
  }

  isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  setMusicMood(mood: MusicMood) {
    this.musicMood = mood;
    this.syncMusicState(mood === 'off' ? 0.35 : 0.6);
  }

  setMusicDucked(ducked: boolean) {
    if (this.musicDucked === ducked) return;
    this.musicDucked = ducked;
    this.syncMusicState(ducked ? 0.25 : 0.6);
  }

  unlock() {
    if (typeof window === 'undefined') return;
    this.unlocked = true;
    this.bindVisibilityListener();
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx
        .resume()
        .then(() => {
          if (this.musicEnabled && !this.muted && this.musicMood !== 'off') {
            this.syncMusicState(0.6);
          }
        })
        .catch(() => {});
    }
    if (this.musicEnabled && !this.muted && this.musicMood !== 'off') {
      this.syncMusicState(0.6);
    }
  }

  private isDocumentHidden(): boolean {
    return typeof document !== 'undefined' && Boolean(document.hidden);
  }

  private bindVisibilityListener() {
    if (this.visibilityBound || typeof document === 'undefined') return;
    this.visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      this.syncMusicState(document.hidden ? 0 : 0.6);
    });
  }

  private async checkAudioUrl(url: string): Promise<boolean> {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok) return false;
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      // Важно: отсекаем SPA fallback (text/html) в Vite dev server
      return contentType.includes('audio');
    } catch {
      return false;
    }
  }

  private probeBgmTracks() {
    if (this.bgmProbeStarted || typeof window === 'undefined' || typeof fetch === 'undefined') {
      return;
    }
    this.bgmProbeStarted = true;

    void (async () => {
      try {
        const manifestRes = await fetch(assetUrl('audio/tracks.json'));
        const contentType = (manifestRes.headers.get('content-type') || '').toLowerCase();
        if (manifestRes.ok && contentType.includes('json')) {
          const data = (await manifestRes.json()) as { calm?: unknown; war?: unknown };
          this.bgmAvailable = {
            calm: Boolean(data?.calm),
            war: Boolean(data?.war)
          };
          if (this.bgmAvailable.calm || this.bgmAvailable.war) {
            this.syncMusicState(BGM_CROSSFADE_SECONDS);
          }
          return;
        }
      } catch {
        // Фолбэк на HEAD-проверки, если tracks.json недоступен или невалиден
      }

      try {
        const [hasCalm, hasWar] = await Promise.all([
          this.checkAudioUrl(BGM_URLS.calm),
          this.checkAudioUrl(BGM_URLS.war)
        ]);
        this.bgmAvailable = { calm: hasCalm, war: hasWar };
        if (hasCalm || hasWar) {
          this.syncMusicState(BGM_CROSSFADE_SECONDS);
        }
      } catch {
        this.bgmAvailable = { calm: false, war: false };
      }
    })();
  }

  private resolveBgmTrack(mood: MusicMood): BgmTrackId | null {
    if (mood === 'off') return null;
    if (mood === 'war') {
      if (this.bgmAvailable.war && !this.bgmHasFailed.war) return 'war';
      return null;
    }
    if (this.bgmAvailable.calm && !this.bgmHasFailed.calm) return 'calm';
    return null;
  }

  private ensureBgmElement(track: BgmTrackId): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    const existing = this.bgmElements[track];
    if (existing) return existing;

    const audio = new Audio(BGM_URLS[track]);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;

    audio.addEventListener('error', () => {
      if (this.bgmHasFailed[track]) return;
      this.bgmHasFailed[track] = true;
      if (this.activeBgmTrack === track) {
        this.activeBgmTrack = null;
      }
      this.syncMusicState(0.5);
    });

    this.bgmElements[track] = audio;
    return audio;
  }

  private stopBgmFade() {
    if (this.bgmFadeTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.bgmFadeTimer);
    }
    this.bgmFadeTimer = null;
  }

  private pauseAllBgmImmediately() {
    this.stopBgmFade();
    (Object.keys(this.bgmElements) as BgmTrackId[]).forEach((track) => {
      const el = this.bgmElements[track];
      if (!el) return;
      el.volume = 0;
      if (!el.paused) el.pause();
    });
  }

  private fadeBgmVolumes(targets: Partial<Record<BgmTrackId, number>>, durationSeconds: number) {
    if (typeof window === 'undefined') return;
    this.stopBgmFade();

    const entries = (Object.keys(this.bgmElements) as BgmTrackId[])
      .map((track) => {
        const el = this.bgmElements[track];
        if (!el) return null;
        const from = Number.isFinite(el.volume) ? el.volume : 0;
        const to = Math.max(0, Math.min(1, targets[track] ?? 0));
        return { track, el, from, to };
      })
      .filter((item): item is { track: BgmTrackId; el: HTMLAudioElement; from: number; to: number } => item !== null);

    if (entries.length === 0) return;

    const durationMs = Math.max(0, durationSeconds * 1000);
    const alreadySettled = entries.every(({ from, to }) => Math.abs(from - to) < 0.001);

    if (durationMs <= 0 || alreadySettled) {
      for (const { el, to } of entries) {
        el.volume = to;
        if (to === 0 && !el.paused) el.pause();
      }
      return;
    }

    const startedAt = performance.now();
    const applyStep = (): boolean => {
      const t = Math.min(1, (performance.now() - startedAt) / durationMs);
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);

      for (const { el, from, to } of entries) {
        el.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
      }

      if (t >= 1) {
        this.stopBgmFade();
        for (const { el, to } of entries) {
          el.volume = to;
          if (to === 0 && !el.paused) el.pause();
        }
        return true;
      }
      return false;
    };

    if (!applyStep()) {
      this.bgmFadeTimer = window.setInterval(() => {
        applyStep();
      }, 32);
    }
  }

  private syncBgmState(desiredTrack: BgmTrackId | null, rampSeconds: number) {
    if (this.isDocumentHidden()) {
      this.pauseAllBgmImmediately();
      return;
    }

    const targets: Partial<Record<BgmTrackId, number>> = {
      calm: 0,
      war: 0
    };

    if (desiredTrack !== null) {
      const el = this.ensureBgmElement(desiredTrack);
      if (el) {
        targets[desiredTrack] = this.musicDucked ? BGM_DUCKED_VOLUME : BGM_BASE_VOLUME;
        if (el.paused) {
          const playPromise = el.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch((err: unknown) => {
              const errName =
                err && typeof err === 'object' && 'name' in err
                  ? String((err as { name: unknown }).name)
                  : '';
              // AbortError случается при быстром pause/play; NotAllowedError — до первого жеста
              if (errName === 'AbortError' || errName === 'NotAllowedError') return;
              this.bgmHasFailed[desiredTrack] = true;
              if (this.activeBgmTrack === desiredTrack) {
                this.activeBgmTrack = null;
              }
              this.syncMusicState(0.5);
            });
          }
        }
      }
    }

    this.activeBgmTrack = desiredTrack;
    this.fadeBgmVolumes(targets, rampSeconds);
  }

  private ensureAmbientGraph(ctx: AudioContext) {
    if (this.musicGain && this.musicFilter && this.droneOscA && this.droneOscB) return;

    const musicGain = ctx.createGain();
    musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicGain.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(340, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);
    filter.connect(musicGain);

    const droneGainA = ctx.createGain();
    droneGainA.gain.setValueAtTime(0.32, ctx.currentTime);
    droneGainA.connect(filter);

    const droneGainB = ctx.createGain();
    droneGainB.gain.setValueAtTime(0.14, ctx.currentTime);
    droneGainB.connect(filter);

    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(110.0, ctx.currentTime);
    oscA.connect(droneGainA);

    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(164.81, ctx.currentTime);
    oscB.detune.setValueAtTime(2.0, ctx.currentTime);
    oscB.connect(droneGainB);

    oscA.start();
    oscB.start();

    this.musicGain = musicGain;
    this.musicFilter = filter;
    this.droneOscA = oscA;
    this.droneOscB = oscB;
  }

  private stopPatternTimer() {
    if (this.patternTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.patternTimer);
    }
    this.patternTimer = null;
    this.activePatternMood = null;
  }

  private startPatternTimer(mood: Exclude<MusicMood, 'off'>) {
    if (this.patternTimer !== null && this.activePatternMood === mood) return;
    this.stopPatternTimer();
    if (typeof window === 'undefined') return;

    const intervalMs = mood === 'calm' ? 3400 : mood === 'tension' ? 1400 : 900;
    this.activePatternMood = mood;
    this.patternStep = 0;

    // Небольшой мягкий акцент сразу при смене настроения в паузе не нужен — идём по тактам
    this.patternTimer = window.setInterval(() => {
      if (
        !this.ctx ||
        this.ctx.state !== 'running' ||
        this.muted ||
        !this.musicEnabled ||
        this.musicDucked ||
        this.musicMood !== mood ||
        this.activeBgmTrack !== null ||
        this.isDocumentHidden()
      ) {
        return;
      }
      this.triggerPatternStep(mood);
    }, intervalMs);
  }

  private triggerPatternStep(mood: Exclude<MusicMood, 'off'>) {
    const ctx = this.ctx;
    const bus = this.musicGain;
    if (!ctx || !bus) return;
    const now = ctx.currentTime;
    const step = this.patternStep++;

    if (mood === 'calm') {
      const note = CALM_PENTATONIC[(step * 2 + (step % 3)) % CALM_PENTATONIC.length];
      const osc = ctx.createOscillator();
      osc.type = step % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(note, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.62, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(filter).connect(gain).connect(bus);
      osc.start(now);
      osc.stop(now + 2.3);
      return;
    }

    if (mood === 'tension') {
      const note = TENSION_PULSE_NOTES[step % TENSION_PULSE_NOTES.length];
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.68, now + 0.09);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      osc.connect(filter).connect(gain).connect(bus);
      osc.start(now);
      osc.stop(now + 1.05);
      return;
    }

    // war: низкий глухой барабанный пульс (sine pitch-drop 95→42 Hz)
    const isAccent = step % 2 === 0;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isAccent ? 95 : 86, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.24);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isAccent ? 220 : 170, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isAccent ? 0.95 : 0.6, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (isAccent ? 0.42 : 0.3));

    osc.connect(filter).connect(gain).connect(bus);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  private syncMusicState(rampSeconds = 0.45) {
    if (typeof window === 'undefined') return;
    const shouldBeActive =
      this.musicEnabled &&
      !this.muted &&
      this.musicMood !== 'off' &&
      !this.isDocumentHidden();

    // Однократная проверка наличия опциональных MP3 после первого пользовательского жеста
    if (this.unlocked && shouldBeActive && !this.bgmProbeStarted) {
      this.probeBgmTracks();
    }

    const desiredBgmTrack = shouldBeActive ? this.resolveBgmTrack(this.musicMood) : null;
    const switchingBgmTrack =
      desiredBgmTrack !== null &&
      this.activeBgmTrack !== null &&
      desiredBgmTrack !== this.activeBgmTrack;
    const effectiveRamp = switchingBgmTrack ? BGM_CROSSFADE_SECONDS : rampSeconds;

    // Управляем опциональными MP3-треками (если доступны)
    if (desiredBgmTrack !== null || this.activeBgmTrack !== null || this.bgmFadeTimer !== null) {
      this.syncBgmState(desiredBgmTrack, effectiveRamp);
    }

    const shouldUseProcedural = shouldBeActive && desiredBgmTrack === null;

    if (!this.ctx) {
      if (!shouldUseProcedural) this.stopPatternTimer();
      return;
    }

    if (shouldUseProcedural && this.ctx.state === 'running') {
      this.ensureAmbientGraph(this.ctx);
    }

    const now = this.ctx.currentTime;

    if (
      shouldUseProcedural &&
      this.musicMood !== 'off' &&
      this.musicFilter &&
      this.droneOscA &&
      this.droneOscB
    ) {
      const moodCfg =
        this.musicMood === 'calm'
          ? { a: 110.0, b: 164.81, detune: 2.0, cutoff: 340 }
          : this.musicMood === 'tension'
            ? { a: 98.0, b: 116.54, detune: 4.0, cutoff: 260 }
            : { a: 73.42, b: 103.83, detune: 6.0, cutoff: 210 };

      this.droneOscA.frequency.setTargetAtTime(moodCfg.a, now, 0.4);
      this.droneOscB.frequency.setTargetAtTime(moodCfg.b, now, 0.4);
      this.droneOscB.detune.setTargetAtTime(moodCfg.detune, now, 0.4);
      this.musicFilter.frequency.setTargetAtTime(moodCfg.cutoff, now, 0.4);
    }

    if (this.musicGain) {
      const target =
        shouldUseProcedural && !this.musicDucked && this.musicMood !== 'off'
          ? AMBIENT_TARGET_GAIN[this.musicMood]
          : 0.0001;
      const param = this.musicGain.gain;
      const current = Math.max(0.0001, param.value);
      param.cancelScheduledValues(now);
      param.setValueAtTime(current, now);
      param.exponentialRampToValueAtTime(
        Math.max(0.0001, target),
        now + Math.max(0.05, effectiveRamp)
      );
    }

    if (
      shouldUseProcedural &&
      !this.musicDucked &&
      this.musicMood !== 'off' &&
      this.ctx.state === 'running'
    ) {
      this.startPatternTimer(this.musicMood);
    } else {
      this.stopPatternTimer();
    }
  }

  private getCtx(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx) this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  private playFilteredNoise(
    duration: number,
    freqStart: number,
    freqEnd: number,
    q: number,
    gainPeak: number,
    delay = 0
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Розовато-мягкий сглаженный шум (имитация плотной картонной карты)
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.08 * white) / 1.08;
      data[i] = last * 2.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const now = ctx.currentTime + delay;
    filter.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(80, freqEnd), now + duration);
    }
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + Math.min(0.014, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
  }

  private playWarmNote(
    freq: number,
    duration: number,
    gainPeak: number,
    delay = 0,
    type: OscillatorType = 'sine',
    endFreq?: number
  ) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = type;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = Math.min(3200, freq * 3.5);

    const gain = ctx.createGain();
    const now = ctx.currentTime + delay;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter).connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  /** Мягкое касание плотной карты */
  cardPick() {
    this.playFilteredNoise(0.045, 720, 520, 1.1, 0.09);
  }

  /** Деликатный деревянный/фетровый щелчок порога свайпа */
  thresholdTick() {
    this.playWarmNote(380, 0.045, 0.065, 0, 'sine', 240);
    this.playFilteredNoise(0.025, 1100, 800, 2.0, 0.035);
  }

  /** Бархатный шелест при отправке карты */
  cardSwipe(direction: 'left' | 'right') {
    this.playFilteredNoise(
      0.14,
      direction === 'right' ? 980 : 760,
      direction === 'right' ? 420 : 300,
      0.85,
      0.12
    );
    this.playWarmNote(
      direction === 'right' ? 246.94 : 220,
      0.16,
      0.035,
      0,
      'triangle',
      direction === 'right' ? 293.66 : 196
    );
  }

  /** Мягкое опускание новой карты + короткая интонация персонажа в стиле Reigns */
  cardFlip(voicePitch: VoicePitch = 'mid') {
    // Тихий удар картонной карты о бархатный стол
    this.playWarmNote(120, 0.09, 0.08, 0.02, 'sine', 58);
    this.playFilteredNoise(0.06, 620, 320, 1.2, 0.06, 0.02);

    // Короткое характерное «бормотание» персонажа (2–3 мягкие ноты)
    const palettes: Record<VoicePitch, number[]> = {
      bass: [110, 123.47, 98],
      baritone: [146.83, 164.81, 130.81],
      mid: [220, 246.94, 196],
      bright: [329.63, 392, 349.23],
      quirky: [261.63, 329.63, 293.66]
    };
    const notes = palettes[voicePitch];
    const jitter = () => 0.94 + Math.random() * 0.12;
    this.playWarmNote(notes[0] * jitter(), 0.09, 0.032, 0.09, 'triangle', notes[1] * jitter());
    this.playWarmNote(notes[2] * jitter(), 0.11, 0.028, 0.17, 'sine', notes[1] * 0.96);
  }

  /** Тёплый щипок арфы / маримбы на сдвиг шкал */
  statShift(up: boolean, big: boolean) {
    if (up) {
      this.playWarmNote(392.0, 0.28, 0.045, 0, 'sine');
      this.playWarmNote(big ? 587.33 : 493.88, 0.34, 0.04, 0.055, 'triangle');
      if (big) this.playWarmNote(783.99, 0.42, 0.028, 0.11, 'sine');
    } else {
      this.playWarmNote(293.66, 0.26, 0.045, 0, 'triangle');
      this.playWarmNote(big ? 220.0 : 261.63, 0.35, 0.045, 0.07, 'sine');
    }
  }

  /** Мягкий колокольчик события-последствия / новой главы */
  breakingNews() {
    this.playWarmNote(523.25, 0.45, 0.042, 0, 'sine');
    this.playWarmNote(659.25, 0.55, 0.038, 0.09, 'sine');
    this.playWarmNote(783.99, 0.65, 0.03, 0.18, 'triangle');
  }

  /** Глухой пульс сердца у опасного края */
  criticalPulse() {
    this.playWarmNote(74, 0.18, 0.085, 0, 'sine', 42);
    this.playWarmNote(68, 0.2, 0.065, 0.2, 'sine', 38);
  }

  /** Торжественный тёплый аккорд */
  milestoneFanfare() {
    const chord = [261.63, 329.63, 392.0, 523.25];
    chord.forEach((n, i) => {
      this.playWarmNote(n, 0.72, 0.038, i * 0.065, i % 2 === 0 ? 'sine' : 'triangle');
    });
  }

  /** Благородная активация Козыря */
  trumpActivate() {
    this.playWarmNote(293.66, 0.45, 0.045, 0, 'triangle');
    this.playWarmNote(440.0, 0.55, 0.045, 0.05, 'sine');
    this.playWarmNote(587.33, 0.68, 0.038, 0.11, 'sine');
  }

  /** Кинематографичный фортепианный/колокольный аккорд на финал */
  gameOverMarch(isVictory = false) {
    if (isVictory) {
      [261.63, 329.63, 392.0, 493.88, 523.25].forEach((n, i) => {
        this.playWarmNote(n, 1.05, 0.04, i * 0.085, 'sine');
      });
      return;
    }
    const minor = [220.0, 261.63, 246.94, 196.0];
    minor.forEach((n, i) => {
      this.playWarmNote(n, i === 3 ? 1.15 : 0.45, 0.045, i * 0.24, 'triangle');
      if (i === 3) {
        this.playWarmNote(n / 2, 1.35, 0.05, i * 0.24, 'sine');
      }
    });
  }
}

export const soundEngine = new SoundEngine();
