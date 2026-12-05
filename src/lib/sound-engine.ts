"use client";

export type SoundKind =
  | "order_chime"
  | "milestone_fanfare"
  | "fraud_alert"
  | "zimi_pulse";

export function playWebgoriSound(kind: SoundKind = "order_chime"): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playNote = (
      freq: number,
      startOffset: number,
      duration: number,
      type: OscillatorType = "sine",
      gainPeak = 0.16
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + startOffset + duration
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (kind === "order_chime") {
      // Crisp luxury cash/crystal chime (C6 -> E6 -> G6 -> C7)
      playNote(1046.5, 0, 0.18, "triangle", 0.18);
      playNote(1318.5, 0.09, 0.2, "triangle", 0.18);
      playNote(1567.98, 0.18, 0.24, "sine", 0.2);
      playNote(2093.0, 0.28, 0.45, "sine", 0.22);
    } else if (kind === "milestone_fanfare") {
      // First order / Website created warm harmonic chord
      playNote(523.25, 0, 0.22, "triangle", 0.16);
      playNote(659.25, 0.1, 0.22, "triangle", 0.16);
      playNote(783.99, 0.2, 0.25, "triangle", 0.18);
      playNote(1046.5, 0.32, 0.55, "sine", 0.24);
      playNote(1318.5, 0.32, 0.55, "sine", 0.14);
    } else if (kind === "fraud_alert") {
      // Double security pulse
      playNote(440, 0, 0.15, "sawtooth", 0.1);
      playNote(349.23, 0.18, 0.25, "sawtooth", 0.12);
    } else {
      // Zimi soft futuristic glass pulse
      playNote(880, 0, 0.14, "sine", 0.12);
      playNote(1318.5, 0.08, 0.26, "sine", 0.14);
    }
  } catch {
    // Audio blocked prior to user gesture
  }
}
