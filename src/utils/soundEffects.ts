// Mobile-first procedural Web Audio engine for Rex Unfold (zero external MP3/WAV dependencies)

// Minimal 1-sample silent PCM WAV data URI for iOS/Android Safari audio unlock inside gesture
const SILENT_PCM_WAV =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

// Musical Rhodes / kalimba chord voicings tuned in D Bhairav / warm Dorian intervals
const STATION_CHORDS: Record<string, number[]> = {
  visualBrand: [293.66, 369.99, 440.0, 587.33],
  dishStudio: [329.63, 415.3, 493.88, 659.25],
  bookingPortal: [293.66, 349.23, 440.0, 523.25],
  localDiscovery: [261.63, 329.63, 392.0, 493.88],
  metaAds: [349.23, 440.0, 523.25, 659.25],
  whatsappFlow: [392.0, 493.88, 587.33, 739.99],
  reputationRetention: [311.13, 392.0, 466.16, 622.25],
  executiveAnalytics: [293.66, 440.0, 587.33, 880.0],
};

class BrandAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private enabled = true;
  private unlocked = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(next ? 0.85 : 0.0001, now, 0.04);
      if (next && this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => undefined);
      }
    }
  }

  public unlock(): void {
    if (typeof window === 'undefined' || !this.enabled) return;

    // Set audioSession playback hint on iOS Safari 17+ so mute switch does not silence user-requested cues
    try {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession && nav.audioSession.type !== 'playback') {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Ignore unsupported audioSession
    }

    // Synchronous silent WAV HTMLAudioElement touch inside user gesture
    if (!this.unlocked) {
      try {
        const silentAudio = new Audio(SILENT_PCM_WAV);
        silentAudio.volume = 0.01;
        void silentAudio.play().catch(() => undefined);
      } catch {
        // Ignore autoplay restrictions before gesture
      }
      this.unlocked = true;
    }

    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.85;

      // Subtle warm acoustic room delay network
      const delay = ctx.createDelay(0.5);
      delay.delayTime.value = 0.21;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.22;
      const damp = ctx.createBiquadFilter();
      damp.type = 'lowpass';
      damp.frequency.value = 1850;

      delay.connect(damp);
      damp.connect(feedback);
      feedback.connect(delay);
      damp.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.delayNode = delay;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private playWarmVoice(
    freq: number,
    startTime: number,
    durationSec: number,
    peakGain: number,
    withRoomDelay = true
  ): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const oscFundamental = ctx.createOscillator();
    const oscBell = ctx.createOscillator();
    const env = ctx.createGain();

    oscFundamental.type = 'sine';
    oscFundamental.frequency.setValueAtTime(freq, startTime);

    // Subtle kalimba/Rhodes tine harmonic
    oscBell.type = 'triangle';
    oscBell.frequency.setValueAtTime(freq * 2, startTime);
    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(0.18, startTime);
    bellGain.gain.exponentialRampToValueAtTime(0.01, startTime + Math.min(0.16, durationSec * 0.4));

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.016);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    oscFundamental.connect(env);
    oscBell.connect(bellGain);
    bellGain.connect(env);

    env.connect(master);
    if (withRoomDelay && this.delayNode) {
      env.connect(this.delayNode);
    }

    oscFundamental.start(startTime);
    oscBell.start(startTime);
    oscFundamental.stop(startTime + durationSec + 0.03);
    oscBell.stop(startTime + durationSec + 0.03);
  }

  public playSoftClick(): void {
    this.unlock();
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playWarmVoice(440, ctx.currentTime, 0.11, 0.032, false);
  }

  public playBrassChime(pitchMultiplier = 1): void {
    this.unlock();
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playWarmVoice(369.99 * pitchMultiplier, now, 0.55, 0.042, true);
    this.playWarmVoice(554.37 * pitchMultiplier, now + 0.045, 0.65, 0.025, true);
  }

  public playStationChord(stationId: string): void {
    this.unlock();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const chord = STATION_CHORDS[stationId] ?? STATION_CHORDS.visualBrand;
    const now = ctx.currentTime;
    chord.forEach((freq, idx) => {
      this.playWarmVoice(freq, now + idx * 0.055, 0.72, 0.034 - idx * 0.004, true);
    });
  }

  public playEntranceDiveCue(): void {
    this.unlock();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Stage 1: Brass latch release double tap
    this.playWarmVoice(220, now, 0.18, 0.045, true);
    this.playWarmVoice(329.63, now + 0.12, 0.28, 0.04, true);

    // Stage 2: Rising Mughal handi lid bloom
    const swellNotes = [293.66, 369.99, 440.0, 587.33, 739.99, 880.0];
    swellNotes.forEach((freq, idx) => {
      this.playWarmVoice(freq, now + 0.32 + idx * 0.14, 1.15, 0.038, true);
    });
  }
}

export const brandAudio = new BrandAudioEngine();
export const soundEngine = {
  isMuted: () => !brandAudio.isEnabled(),
  setMuted: (muted: boolean) => brandAudio.setEnabled(!muted),
  playSoftClick: () => brandAudio.playSoftClick(),
  playBrassChime: (pitchMultiplier = 1) => brandAudio.playBrassChime(pitchMultiplier),
  playStationChord: (id: string) => brandAudio.playStationChord(id),
  playEntranceDiveCue: () => brandAudio.playEntranceDiveCue(),
};
