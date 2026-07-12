"use client";

import { useApp } from "@/lib/state";
import { useCallback, useRef } from "react";

/**
 * The satisfying checkbox: animated SVG checkmark draw-in + scale pop,
 * with an optional synthesized click sound (no audio asset needed).
 */

let audioCtx: AudioContext | null = null;

/** Short synthesized "pop" via WebAudio. Created lazily on first tap. */
function playPop() {
  try {
    audioCtx ??= new AudioContext();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, t);
    osc.frequency.exponentialRampToValueAtTime(990, t + 0.08);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  } catch {
    // Audio not available (e.g. autoplay policy) — silently skip.
  }
}

interface Props {
  checked: boolean;
  onToggle: () => void;
  /** Visual size in px (default 28). */
  size?: number;
  disabled?: boolean;
  /** Accessible label describing what's being checked. */
  label: string;
}

export default function Checkbox({ checked, onToggle, size = 28, disabled, label }: Props) {
  const { data } = useApp();
  const justChecked = useRef(false);

  const handle = useCallback((e: React.MouseEvent) => {
    // Rows often wrap this checkbox with their own click handler that
    // calls the same toggle — stop the bubble so it doesn't fire twice.
    e.stopPropagation();
    if (disabled) return;
    justChecked.current = !checked;
    if (!checked && data.settings.soundOn) playPop();
    onToggle();
  }, [checked, disabled, onToggle, data.settings.soundOn]);

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={handle}
      className={`shrink-0 rounded-lg border-2 transition-colors duration-150 flex items-center justify-center
        ${checked ? "bg-good border-good check-anim" : "bg-transparent border-line hover:border-muted"}
        ${disabled ? "opacity-40" : "active:scale-95 cursor-pointer"}`}
      style={{ width: size, height: size }}
    >
      {checked && (
        <svg
          className="check-anim"
          width={size * 0.62}
          height={size * 0.62}
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M4 12.5L9.5 18L20 6.5"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
