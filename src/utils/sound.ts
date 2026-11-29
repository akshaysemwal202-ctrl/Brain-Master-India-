// Synthesized 2D cartoon sound effects and optional gentle melody using Web Audio API (100% offline)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private soundEnabled = true;
  private musicEnabled = false;
  private vibrationEnabled = true;
  private musicTimer: number | null = null;
  private musicStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public configure(sound: boolean, music: boolean, vibration: boolean) {
    this.soundEnabled = sound;
    this.vibrationEnabled = vibration;
    if (music !== this.musicEnabled) {
      this.musicEnabled = music;
      if (music) {
        this.startMusic();
      } else {
        this.stopMusic();
      }
    }
  }

  public vibrate(pattern: number | number[]) {
    if (!this.vibrationEnabled) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore unsupported vibration environments
      }
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    endFreq?: number,
    delay = 0
  ) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playTap() {
    this.playTone(520, 0.07, 'triangle', 0.12, 680);
    this.vibrate(10);
  }

  public playPop() {
    this.playTone(340, 0.09, 'sine', 0.16, 780);
    this.vibrate(15);
  }

  public playBoing() {
    this.playTone(220, 0.16, 'sine', 0.16, 480);
    this.playTone(480, 0.14, 'triangle', 0.1, 310, 0.1);
  }

  public playWhoosh() {
    this.playTone(460, 0.12, 'sine', 0.08, 190);
  }

  public playWrong() {
    this.playTone(240, 0.14, 'sawtooth', 0.09, 175);
    this.playTone(175, 0.18, 'sawtooth', 0.09, 130, 0.12);
    this.vibrate([30, 40, 30]);
  }

  public playCoin() {
    this.playTone(987.77, 0.09, 'sine', 0.14);
    this.playTone(1318.51, 0.22, 'sine', 0.15, undefined, 0.08);
    this.vibrate(20);
  }

  public playHint() {
    this.playTone(587.33, 0.1, 'triangle', 0.13);
    this.playTone(880, 0.2, 'triangle', 0.14, undefined, 0.09);
  }

  public playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, i === 3 ? 0.34 : 0.14, 'triangle', 0.16, undefined, i * 0.09);
    });
    this.vibrate([25, 45, 50]);
  }

  public playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, i === notes.length - 1 ? 0.45 : 0.13, 'triangle', 0.16, undefined, i * 0.08);
    });
    this.vibrate([30, 40, 30, 40, 70]);
  }

  public startMusic() {
    if (this.musicTimer !== null || !this.musicEnabled) return;
    // Playful pentatonic cartoon marimba loop
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];
    this.musicTimer = window.setInterval(() => {
      if (!this.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;
      const freq = scale[this.musicStep % scale.length];
      this.musicStep++;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.035, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }, 420);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
