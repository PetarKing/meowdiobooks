import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

// One turn of the cylinder. Quarter-beat offsets and MIDI pitches for two hands.
const melody = [
  [0, 76], [2, 79], [3, 83], [5, 86], [6, 83], [8, 81], [10, 79],
  [12, 74], [14, 76], [15, 79], [17, 83], [18, 81], [21, 78],
  [24, 76], [26, 79], [27, 83], [29, 86], [30, 88], [33, 86],
  [36, 83], [38, 79], [39, 81], [41, 78], [42, 79], [45, 67],
];
const bass = [48, 55, 60, 55, 50, 57, 62, 57, 52, 59, 64, 59, 48, 50, 43, 55];

function wind(context: AudioContext, onEnd: () => void) {
  const start = context.currentTime + 0.04;
  // A quiet fundamental and a shorter, slightly inharmonic bell overtone.
  function chime(beat: number, pitch: number, volume: number, last = false) {
    const time = start + beat * 0.145;
    for (const ratio of [1, 2.01]) {
      const bell = context.createOscillator();
      const gain = context.createGain();
      bell.frequency.value = 440 * 2 ** ((pitch - 69) / 12) * ratio;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(volume / (ratio * ratio), time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.00001, time + 1.65 / ratio);
      bell.connect(gain).connect(context.destination);
      bell.start(time);
      bell.stop(time + 1.7);
      if (last && ratio === 1) bell.onended = onEnd;
    }
  }
  bass.forEach((note, i) => chime(i * 3, note, 0.042));
  melody.forEach(([beat, note], i) => chime(beat, note, 0.06, i === melody.length - 1));
}

/** The instrument is opt-in. It owns no book audio and dies with this view. */
export function MusicBox() {
  const { t } = useTranslation();
  const player = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  function stop() {
    const context = player.current;
    player.current = null;
    if (context && context.state !== "closed") void context.close();
    setPlaying(false);
  }

  useEffect(() => {
    const pause = () => { if (document.hidden) stop(); };
    document.addEventListener("visibilitychange", pause);
    return () => {
      document.removeEventListener("visibilitychange", pause);
      stop();
    };
  }, []);

  async function toggle() {
    if (player.current) return stop();
    try {
      const context = new AudioContext();
      player.current = context;
      setPlaying(true);
      await context.resume();
      if (player.current === context) wind(context, () => { if (player.current === context) stop(); });
    } catch {
      stop();
      setUnavailable(true);
    }
  }

  const label = t(playing ? "Stop music box" : "Play music box");
  if (unavailable || typeof AudioContext === "undefined") return null;
  return <button type="button" className="music-box-key" aria-label={label} title={label} onClick={toggle} data-playing={playing}>
    <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
      {playing ? <rect x="14" y="14" width="12" height="12" rx="1" /> : <path d="M15 12 29 20 15 28Z" />}
    </svg>
  </button>;
}
