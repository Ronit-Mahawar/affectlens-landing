"use client";

import { useEffect, useRef, useState } from "react";
import {
  SAMPLE,
  SAMPLE_DURATION,
  emotionColor,
  emotionEmoji,
  sentimentColor,
  sentimentEmoji,
} from "~/lib/emotions";

const BARS = 48;

function fmt(t: number) {
  const s = Math.floor(t);
  return `00:${String(s).padStart(2, "0")}.${Math.floor((t - s) * 10)}`;
}

export function HeroDemo() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const last = useRef<number | null>(null);

  // Respect reduced motion: start paused on an interesting line.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setT(8);
    }
  }, []);

  useEffect(() => {
    if (!playing) {
      last.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (last.current !== null) {
        const dt = (now - last.current) / 1000;
        setT((prev) => (prev + dt) % SAMPLE_DURATION);
      }
      last.current = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const idx = Math.max(
    0,
    SAMPLE.findIndex((u) => t >= u.start_time && t < u.end_time),
  );
  const u = SAMPLE[idx]!;
  const top = u.emotions[0]!;
  const topColor = emotionColor(top.label);

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 opacity-40 blur-3xl transition-colors duration-1000"
        style={{
          background: `radial-gradient(50% 50% at 40% 40%, ${topColor}, transparent 70%)`,
        }}
      />

      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface/90 shadow-2xl shadow-black/60 backdrop-blur">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-[11px] text-dim">
            POST /api/sentiment-inference
          </span>
          <span className="hidden font-mono text-[11px] text-dim sm:block">
            sample output
          </span>
        </div>

        <div className="grid md:grid-cols-[1.35fr_1fr]">
          {/* Video side */}
          <div className="border-b border-line p-4 md:border-r md:border-b-0">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-[#0b0b10]">
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 h-[90%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-2xl transition-colors duration-700"
                style={{ background: topColor }}
              />
              <svg
                aria-hidden
                viewBox="0 0 200 160"
                className="absolute bottom-0 left-1/2 h-[88%] -translate-x-1/2"
              >
                <ellipse cx="100" cy="62" rx="30" ry="36" fill="rgb(0 0 0 / 0.35)" stroke="rgb(255 255 255 / 0.22)" />
                <path
                  d="M30 160c4-34 32-52 70-52s66 18 70 52"
                  fill="rgb(0 0 0 / 0.35)"
                  stroke="rgb(255 255 255 / 0.22)"
                />
              </svg>
              <div className="absolute top-3 left-3 flex items-center gap-2 rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] text-ink/80 sm:text-[11px]">
                <span className="blink h-1.5 w-1.5 rounded-full bg-anger" />
                user_interview.mp4
              </div>
              <div className="absolute top-3 right-3 rounded-md bg-black/50 px-2 py-1 font-mono text-[10px] text-ink/80 tabular-nums sm:text-[11px]">
                {fmt(t)} / {fmt(SAMPLE_DURATION)}
              </div>

              {/* waveform */}
              <div
                aria-hidden
                className="absolute inset-x-4 bottom-12 flex h-8 items-center gap-[3px] sm:bottom-14"
              >
                {Array.from({ length: BARS }).map((_, i) => (
                  <span
                    key={i}
                    className="wave-bar h-full flex-1 rounded-full bg-white/50"
                    style={{
                      animationDelay: `${(i * 97) % 1100}ms`,
                      animationPlayState: playing ? "running" : "paused",
                      opacity: 0.25 + ((i * 37) % 60) / 100,
                    }}
                  />
                ))}
              </div>

              {/* caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pt-6 pb-3">
                <p className="truncate text-center text-xs text-white sm:text-sm">
                  {u.text}
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause demo" : "Play demo"}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong bg-white/5 text-ink transition hover:bg-white/10"
              >
                {playing ? (
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
                    <rect width="3" height="12" rx="1" />
                    <rect x="7" width="3" height="12" rx="1" />
                  </svg>
                ) : (
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
                    <path d="M0 1.2v9.6a1 1 0 0 0 1.5.86l8-4.8a1 1 0 0 0 0-1.72l-8-4.8A1 1 0 0 0 0 1.2Z" />
                  </svg>
                )}
              </button>
              <div className="relative flex h-8 flex-1">
                {SAMPLE.map((seg, i) => {
                  const w = ((seg.end_time - seg.start_time) / SAMPLE_DURATION) * 100;
                  const active = i === idx;
                  return (
                    <button
                      key={seg.start_time}
                      type="button"
                      onClick={() => setT(seg.start_time + 0.01)}
                      aria-label={`Jump to utterance ${i + 1}: ${seg.emotions[0]!.label}`}
                      className="group h-full px-[2px]"
                      style={{ width: `${w}%` }}
                    >
                      <span
                        className="block h-full rounded-md transition-opacity duration-300 group-hover:opacity-90"
                        style={{
                          background: emotionColor(seg.emotions[0]!.label),
                          opacity: active ? 1 : 0.28,
                        }}
                      />
                    </button>
                  );
                })}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-1 -bottom-1 w-0.5 rounded-full bg-white shadow-[0_0_8px_white]"
                  style={{ left: `${(t / SAMPLE_DURATION) * 100}%` }}
                />
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 pl-11 text-[10px] text-dim">
              {Array.from(new Set(SAMPLE.map((s) => s.emotions[0]!.label))).map((e) => (
                <span key={e} className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: emotionColor(e) }} />
                  {e}
                </span>
              ))}
            </div>
          </div>

          {/* Readout side */}
          <div className="flex flex-col gap-5 p-5" aria-live="polite">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-dim">
                <span>utterance {String(idx + 1).padStart(2, "0")} / {String(SAMPLE.length).padStart(2, "0")}</span>
                <span className="tabular-nums">
                  {u.start_time.toFixed(1)}s – {u.end_time.toFixed(1)}s
                </span>
              </div>
              <p className="mt-2 min-h-[3rem] font-serif text-xl leading-snug text-ink italic">
                “{u.text}”
              </p>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-muted">Emotion · top 3</div>
              <div className="flex flex-col gap-2">
                {u.emotions.map((e, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs">
                    <span className="w-20 shrink-0 capitalize text-ink/90">
                      {emotionEmoji(e.label)} {e.label}
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-[width] duration-500"
                        style={{ width: `${e.confidence * 100}%`, background: emotionColor(e.label) }}
                      />
                    </div>
                    <span className="w-9 text-right font-mono text-dim tabular-nums">
                      {Math.round(e.confidence * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-muted">Sentiment · top 3</div>
              <div className="flex flex-col gap-2">
                {u.sentiments.map((s, i) => (
                  <div key={i} className="flex items-center gap-3 text-xs">
                    <span className="w-20 shrink-0 capitalize text-ink/90">
                      {sentimentEmoji(s.label)} {s.label}
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-[width] duration-500"
                        style={{ width: `${s.confidence * 100}%`, background: sentimentColor(s.label) }}
                      />
                    </div>
                    <span className="w-9 text-right font-mono text-dim tabular-nums">
                      {Math.round(s.confidence * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
