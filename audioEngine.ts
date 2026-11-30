import type { AreaId } from '../types/game';

export type SfxName =
  | 'pickup'
  | 'place'
  | 'bell'
  | 'envelope'
  | 'paper'
  | 'gear'
  | 'conveyor'
  | 'switch'
  | 'wind'
  | 'success'
  | 'error'
  | 'letter'
  | 'door'
  | 'secret'
  | 'delivery'
  | 'step'
  | 'stamp';

export type InstrumentId = 'bell' | 'drum' | 'wood' | 'synth';

const CHORD_PROGRESSIONS: Record<AreaId, number[][]> = {
  post_office: [
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 392.0], // G6
  ],
  workshop: [
    [293.66, 349.23, 440.0, 523.25], // Dm7
    [196.0, 246.94, 293.66, 349.23], // G7sus
    [261.63, 329.63, 392.0, 440.0], // C6
    [220.0, 261.63, 329.63, 392.0], // Am7
  ],
  garden: [
    [349.23, 440.0, 523.25, 659.25], // Fmaj7
    [329.63, 392.0, 493.88, 587.33], // Em7
    [293.66, 349.23, 440.0, 523.25], // Dm7
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
  ],
};

class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private muted = false;
  private volume = 0.65;
  private unlocked = false;

  private musicTimer: number | null = null;
  private stepIndex = 0;
  private currentArea: AreaId = 'post_office';
  private fragmentsCount = 0;
  private musicDucked = false;

  public isUnlocked(): boolean {
    return this.unlocked;
  }

  public getSettings() {
    return {
      muted: this.muted,
      volume: this.volume,
      unlocked: this.unlocked,
    };
  }

  public unlock(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.gain.value = 0.26;
      this.sfxGain.gain.value = 0.58;
      this.masterGain.gain.value = this.muted ? 0 : this.volume;

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    this.unlocked = true;
    this.startAmbientLoop();
    return this.ctx;
  }

  public getContext(): AudioContext | null {
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
    }
  }

  public setArea(area: AreaId) {
    this.currentArea = area;
  }

  public setFragmentsCount(count: number) {
    this.fragmentsCount = count;
  }

  public setMusicDucked(ducked: boolean) {
    this.musicDucked = ducked;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(ducked ? 0.04 : 0.26, this.ctx.currentTime, 0.14);
    }
  }

  private startAmbientLoop() {
    if (this.musicTimer !== null || typeof window === 'undefined') return;
    this.musicTimer = window.setInterval(() => {
      if (!this.ctx || !this.musicGain || this.muted || this.ctx.state !== 'running') return;
      if (this.musicDucked) return;

      const now = this.ctx.currentTime;
      const chords = CHORD_PROGRESSIONS[this.currentArea];
      const bar = Math.floor(this.stepIndex / 4) % chords.length;
      const beat = this.stepIndex % 4;
      const chord = chords[bar];

      // Ambient warm pad
      if (beat === 0) {
        this.schedulePadNote(chord[0] * 0.5, now, 2.2, 0.085);
        this.schedulePadNote(chord[1], now, 2.0, 0.055);
      }

      // Gentle clockwork post-office pulse (subtle marimba)
      const noteFreq = chord[beat % chord.length];
      this.scheduleMarimbaNote(noteFreq, now + 0.02, 0.48, 0.07);

      // Fragment 1: Brass Bell sparkle
      if (this.fragmentsCount >= 1 && (beat === 1 || beat === 3)) {
        this.scheduleBellNote(chord[(beat + 1) % chord.length] * 2, now + 0.05, 0.9, 0.045);
      }

      // Fragment 2: Warm harmonic fifth
      if (this.fragmentsCount >= 2 && beat === 2) {
        this.schedulePadNote(chord[2], now + 0.02, 1.0, 0.05);
      }

      // Fragment 3: Soft workshop rhythm tap
      if (this.fragmentsCount >= 3 && (beat === 0 || beat === 2)) {
        this.scheduleMarimbaNote(chord[2] * 1.5, now + 0.03, 0.35, 0.05);
      }

      // Fragment 4: Full garden shimmer
      if (this.fragmentsCount >= 4 && beat === 3) {
        this.scheduleBellNote(chord[3] * 2, now + 0.06, 1.4, 0.055);
      }

      this.stepIndex++;
    }, 640);
  }

  public stopAll() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  private schedulePadNote(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  private scheduleMarimbaNote(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private scheduleBellNote(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.0, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.25;

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  public playToneHz(
    hz: number,
    duration = 0.42,
    wave: OscillatorType = 'sine',
    peak = 0.2,
    when?: number
  ) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxGain || this.muted || ctx.state !== 'running') return;
    const t = when ?? ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(hz, t);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(hz * 2, t);
    overGain.gain.value = 0.16;

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(t);
    overtone.start(t);
    osc.stop(t + duration + 0.04);
    overtone.stop(t + duration + 0.04);
  }

  public playInstrumentAt(instrument: InstrumentId, when?: number, pitchMultiplier = 1) {
    const ctx = this.ctx;
    if (!ctx || !this.sfxGain || this.muted || ctx.state !== 'running') return;
    const t = when ?? ctx.currentTime;

    if (instrument === 'bell') {
      const freqs = [783.99 * pitchMultiplier, 1567.98 * pitchMultiplier];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.08, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
        osc.connect(g);
        g.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.65);
      });
    } else if (instrument === 'drum') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165 * pitchMultiplier, t);
      osc.frequency.exponentialRampToValueAtTime(68, t + 0.16);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.32, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.24);
    } else if (instrument === 'wood') {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25 * pitchMultiplier, t);
      osc.frequency.exponentialRampToValueAtTime(420 * pitchMultiplier, t + 0.07);
      filter.type = 'bandpass';
      filter.frequency.value = 950;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.28, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.17);
    } else {
      const chord = [329.63 * pitchMultiplier, 440.0 * pitchMultiplier, 523.25 * pitchMultiplier];
      chord.forEach((f) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
        osc.connect(filter);
        filter.connect(g);
        g.connect(this.sfxGain!);
        osc.start(t);
        osc.stop(t + 0.56);
      });
    }
  }

  public playSfx(name: SfxName) {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    const tone = (
      freq: number,
      endFreq: number,
      dur: number,
      type: OscillatorType = 'sine',
      peak = 0.2,
      delay = 0
    ) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t + delay);
      if (endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, t + delay + dur);
      }
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.linearRampToValueAtTime(peak, t + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      osc.connect(g);
      g.connect(this.sfxGain!);
      osc.start(t + delay);
      osc.stop(t + delay + dur + 0.03);
    };

    const noiseBurst = (dur: number, filterFreq: number, peak = 0.12) => {
      const sampleCount = Math.floor(ctx.sampleRate * dur);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = filterFreq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(peak, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(this.sfxGain!);
      src.start(t);
    };

    switch (name) {
      case 'pickup':
        tone(523.25, 659.25, 0.12, 'triangle', 0.22, 0);
        tone(659.25, 783.99, 0.16, 'sine', 0.22, 0.07);
        break;
      case 'place':
        tone(392.0, 293.66, 0.12, 'triangle', 0.2, 0);
        break;
      case 'bell':
        tone(1046.5, 1046.5, 0.65, 'sine', 0.22, 0);
        tone(2093.0, 2093.0, 0.4, 'sine', 0.09, 0);
        break;
      case 'envelope':
      case 'paper':
        noiseBurst(0.14, 1800, 0.11);
        tone(440, 520, 0.08, 'sine', 0.08, 0.02);
        break;
      case 'gear':
        tone(220, 170, 0.06, 'triangle', 0.16, 0);
        tone(330, 260, 0.04, 'square', 0.04, 0.02);
        break;
      case 'conveyor':
        tone(130, 165, 0.18, 'triangle', 0.14, 0);
        noiseBurst(0.16, 420, 0.06);
        break;
      case 'stamp':
        tone(440, 220, 0.08, 'triangle', 0.24, 0);
        noiseBurst(0.07, 1200, 0.12);
        break;
      case 'switch':
        tone(480, 320, 0.06, 'triangle', 0.18, 0);
        break;
      case 'wind':
        tone(330, 440, 0.09, 'triangle', 0.14, 0);
        tone(440, 587, 0.09, 'triangle', 0.14, 0.07);
        break;
      case 'success':
        tone(523.25, 523.25, 0.18, 'sine', 0.2, 0);
        tone(659.25, 659.25, 0.18, 'sine', 0.2, 0.1);
        tone(783.99, 783.99, 0.22, 'sine', 0.2, 0.2);
        tone(1046.5, 1046.5, 0.45, 'sine', 0.22, 0.3);
        break;
      case 'error':
        tone(220, 175, 0.18, 'triangle', 0.16, 0);
        break;
      case 'letter':
        tone(587.33, 587.33, 0.16, 'sine', 0.16, 0);
        tone(880.0, 880.0, 0.26, 'sine', 0.16, 0.09);
        break;
      case 'door':
        tone(196.0, 261.63, 0.16, 'triangle', 0.2, 0);
        tone(329.63, 392.0, 0.22, 'sine', 0.16, 0.1);
        break;
      case 'secret':
        [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
          tone(f, f, 0.35, 'sine', 0.16, i * 0.08);
        });
        break;
      case 'delivery':
        [349.23, 440.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          tone(f, f, 0.55, 'sine', 0.18, i * 0.11);
        });
        break;
      case 'step':
        tone(160, 120, 0.04, 'triangle', 0.035, 0);
        break;
    }
  }

  public playFinaleMelody() {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + 0.08;
    // Combines all 4 recovered fragments into one warm final musical arrangement
    const seq: Array<{ time: number; inst: InstrumentId; mult: number }> = [
      { time: 0.0, inst: 'bell', mult: 0.67 }, // Fragment I
      { time: 0.0, inst: 'synth', mult: 1.0 }, // Fragment II
      { time: 0.45, inst: 'wood', mult: 1.0 }, // Fragment III
      { time: 0.9, inst: 'bell', mult: 0.84 },
      { time: 1.35, inst: 'drum', mult: 1.0 },
      { time: 1.8, inst: 'bell', mult: 1.0 },
      { time: 2.25, inst: 'wood', mult: 1.25 },
      { time: 2.7, inst: 'synth', mult: 1.12 },
      { time: 2.7, inst: 'bell', mult: 1.33 }, // Fragment IV high chime
      { time: 3.3, inst: 'bell', mult: 1.12 },
      { time: 3.75, inst: 'wood', mult: 1.0 },
      { time: 4.2, inst: 'synth', mult: 1.0 },
      { time: 4.2, inst: 'bell', mult: 1.5 },
    ];
    seq.forEach((n) => {
      this.playInstrumentAt(n.inst, t + n.time, n.mult);
    });
  }
}

export const audioEngine = new CozyAudioEngine();
