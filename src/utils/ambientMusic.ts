// Synthesized ambient background music using the Web Audio API.
// Starts cleanly on user interaction without relying on external audio URLs.

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private isPlaying = false;
  private muted = false;
  private step = 0;

  // Warm atmospheric minor-9th / suspended chord progression (Hz)
  private readonly chords: number[][] = [
    [130.81, 196.0, 233.08, 293.66], // Cm9
    [103.83, 155.56, 196.0, 233.08], // Abmaj7
    [116.54, 174.61, 207.65, 261.63], // Bb6
    [98.0, 146.83, 174.61, 233.08], // Gm7
  ];

  private readonly melodyNotes: number[] = [
    523.25, 587.33, 622.25, 783.99, 622.25, 587.33, 466.16, 392.0,
    466.16, 523.25, 587.33, 698.46, 587.33, 523.25, 466.16, 392.0,
  ];

  public start(): void {
    if (this.isPlaying) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(
      this.muted ? 0.0001 : 0.22,
      this.ctx.currentTime + 1.4,
    );
    this.masterGain.connect(this.ctx.destination);

    this.isPlaying = true;
    this.step = 0;

    // Trigger first chord immediately
    this.playStep();

    // Advance every 1.6s for a calm, atmospheric tempo
    this.schedulerId = window.setInterval(() => {
      this.playStep();
    }, 1600);
  }

  private playStep(): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== 'running') return;

    const now = this.ctx.currentTime;

    // Play warm pad chord every 4 steps
    if (this.step % 4 === 0) {
      const chordIndex = Math.floor(this.step / 4) % this.chords.length;
      const chord = this.chords[chordIndex];
      this.triggerPadChord(chord, now, 6.2);
    }

    // Play gentle bell/pluck melody note on each step
    const noteFreq = this.melodyNotes[this.step % this.melodyNotes.length];
    this.triggerPluck(noteFreq, now, 2.2);

    this.step += 1;
  }

  private triggerPadChord(freqs: number[], startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, startTime);
    filter.Q.setValueAtTime(0.7, startTime);

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(0.14, startTime + 1.4);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.1);
    }
  }

  private triggerPluck(freq: number, startTime: number, duration: number): void {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.09, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now,
    );
    this.masterGain.gain.exponentialRampToValueAtTime(
      mute ? 0.0001 : 0.22,
      now + 0.2,
    );
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public dispose(): void {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.isPlaying = false;
  }
}

export const ambientMusic = new AmbientMusicEngine();
