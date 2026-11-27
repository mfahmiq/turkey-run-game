// All sound is synthesised with WebAudio — no audio files, nothing fetched.
// A gobble is a burst of quick descending blips; the alarm is a rising
// sting; pickups chirp; being caught thuds; escaping plays a little fanfare.
export function createSound() {
  let audio = null;
  let muted = false;

  function context() {
    if (audio === null) {
      try {
        const AudioContext = window.AudioContext ?? window.webkitAudioContext;
        audio = new AudioContext();
      } catch {
        audio = false;
      }
    }
    return audio || null;
  }

  function tone(frequency, startAt, duration, type, volume) {
    const ctx = context();
    if (ctx === null || muted) return;
    try {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + startAt);
      gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
      gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startAt + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + duration);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(ctx.currentTime + startAt);
      oscillator.stop(ctx.currentTime + startAt + duration + 0.05);
    } catch {
      // Sound is garnish: a failure here never stops the game.
    }
  }

  return {
    unlock() {
      const ctx = context();
      if (ctx !== null && ctx.state === 'suspended') ctx.resume().catch(() => {});
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    gobble() {
      tone(520, 0, 0.09, 'square', 0.12);
      tone(430, 0.09, 0.09, 'square', 0.12);
      tone(360, 0.18, 0.12, 'square', 0.12);
      tone(300, 0.3, 0.16, 'square', 0.1);
    },
    pickup() {
      tone(660, 0, 0.08, 'sine', 0.14);
      tone(990, 0.07, 0.12, 'sine', 0.14);
    },
    alarm() {
      tone(220, 0, 0.14, 'sawtooth', 0.14);
      tone(330, 0.12, 0.18, 'sawtooth', 0.14);
      tone(440, 0.26, 0.2, 'sawtooth', 0.12);
    },
    hurt() {
      tone(160, 0, 0.2, 'sawtooth', 0.18);
      tone(90, 0.12, 0.3, 'triangle', 0.2);
    },
    stageClear() {
      tone(523, 0, 0.12, 'sine', 0.14);
      tone(659, 0.1, 0.12, 'sine', 0.14);
      tone(784, 0.2, 0.2, 'sine', 0.14);
    },
    escape() {
      [523, 659, 784, 1047, 784, 1047].forEach((note, i) => {
        tone(note, i * 0.13, 0.16, 'triangle', 0.16);
      });
    },
  };
}
