/**
 * Gentle, cheerful procedural marimba/kalimba background music loop
 * built with Web Audio API so zero external MP3 dependencies are needed.
 */
export class BgmEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private noteStep = 0;
  private isPlaying = false;
  private targetVolume = 0.08;
  private isDucked = false;

  // Uplifting C-major pentatonic educational melody (frequencies in Hz)
  private readonly melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 659.25, 523.25, 392.0,
    440.0, 523.25, 659.25, 523.25,
    587.33, 493.88, 392.0, 0,
  ];

  private readonly bass = [
    261.63, 0, 196.0, 0,
    293.66, 0, 196.0, 0,
    220.0, 0, 164.81, 0,
    196.0, 0, 196.0, 0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    peakGain: number
  ) {
    if (!this.ctx || !this.masterGain || freq <= 0) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private scheduleTick = () => {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime + 0.02;
    const idx = this.noteStep % this.melody.length;
    const melFreq = this.melody[idx];
    const bassFreq = this.bass[idx];

    if (melFreq > 0) {
      this.playTone(melFreq, now, 0.36, "triangle", 0.32);
    }
    if (bassFreq > 0) {
      this.playTone(bassFreq, now, 0.65, "sine", 0.2);
    }
    this.noteStep += 1;
  };

  private updateGain() {
    if (!this.ctx || !this.masterGain) return;
    const effective = this.isPlaying
      ? this.targetVolume * (this.isDucked ? 0.55 : 1)
      : 0;
    this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain.gain.setTargetAtTime(effective, this.ctx.currentTime, 0.14);
  }

  start() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.updateGain();
    this.scheduleTick();
    this.timerId = window.setInterval(this.scheduleTick, 460);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.updateGain();
  }

  setVolume(masterVolume: number) {
    // Keep background music noticeably softer than narration voice.
    this.targetVolume = Math.max(0, Math.min(1, masterVolume)) * 0.11;
    this.updateGain();
  }

  setDucked(ducked: boolean) {
    this.isDucked = ducked;
    this.updateGain();
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
