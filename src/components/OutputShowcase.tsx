"use client";

import { useState } from "react";
import {
  EMOTIONS,
  SAMPLE,
  SENTIMENTS,
  emotionColor,
  emotionEmoji,
  sentimentColor,
  sentimentEmoji,
} from "~/lib/emotions";

// Share of each label across the whole clip (sum of confidences / utterances).
function mix<T extends string>(pick: (u: (typeof SAMPLE)[number]) => { label: T; confidence: number }[]) {
  const totals = new Map<T, number>();
  for (const u of SAMPLE) for (const x of pick(u)) totals.set(x.label, (totals.get(x.label) ?? 0) + x.confidence);
  const sum = [...totals.values()].reduce((a, b) => a + b, 0);
  return [...totals.entries()]
    .map(([label, v]) => ({ label, share: v / sum }))
    .sort((a, b) => b.share - a.share);
}

const emotionMix = mix((u) => u.emotions);
const sentimentMix = mix((u) => u.sentiments);

function Json() {
  const sample = { analysis: { utterances: SAMPLE.slice(1, 3) } };
  const text = JSON.stringify(sample, null, 2).replace(
    /\n(\s*)\]\n(\s*)\}\n\}$/,
    "\n$1  // …one object per spoken line\n$1]\n$2}\n}",
  );
  // tiny highlighter: keys, strings, numbers, comments
  const re = /(?<key>"(?:[^"\\]|\\.)*"(?=\s*:))|(?<str>"(?:[^"\\]|\\.)*")|(?<num>-?\d+(?:\.\d+)?)|(?<com>\/\/[^\n]*)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > lastIndex) nodes.push(text.slice(lastIndex, i));
    const g = m.groups ?? {};
    const cls = g.key ? "text-sadness" : g.str ? "text-positive" : g.num ? "text-surprise" : "text-dim";
    nodes.push(
      <span key={i} className={cls}>
        {m[0]}
      </span>,
    );
    lastIndex = i + m[0].length;
  }
  nodes.push(text.slice(lastIndex));
  return (
    <pre className="max-h-[460px] overflow-auto p-5 font-mono text-[12px] leading-relaxed text-ink/80">
      <code>{nodes}</code>
    </pre>
  );
}

function Visual() {
  return (
    <div className="flex flex-col">
      {/* Clip summary */}
      <div className="grid gap-5 border-b border-line p-5 sm:grid-cols-2">
        {[
          { title: "Emotion mix across the clip", data: emotionMix, color: emotionColor, emoji: emotionEmoji },
          { title: "Sentiment mix across the clip", data: sentimentMix, color: sentimentColor, emoji: sentimentEmoji },
        ].map((g) => (
          <div key={g.title}>
            <div className="mb-2 text-xs text-muted">{g.title}</div>
            <div className="flex h-2.5 overflow-hidden rounded-full">
              {g.data.map((d) => (
                <span key={d.label} title={`${d.label} ${Math.round(d.share * 100)}%`} style={{ width: `${d.share * 100}%`, background: g.color(d.label) }} />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-dim">
              {g.data.slice(0, 4).map((d) => (
                <span key={d.label} className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: g.color(d.label) }} />
                  <span className="capitalize text-ink/80">{d.label}</span> {Math.round(d.share * 100)}%
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Utterances */}
      <ol>
        {SAMPLE.map((u, i) => {
          const e = u.emotions[0]!;
          const s = u.sentiments[0]!;
          return (
            <li
              key={u.start_time}
              className="grid grid-cols-[72px_1fr] gap-x-4 gap-y-2 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[72px_1fr_200px] sm:items-center"
            >
              <span className="font-mono text-[11px] text-dim tabular-nums">
                {u.start_time.toFixed(1)}–{u.end_time.toFixed(1)}s
              </span>
              <p className="text-sm text-ink/90">{u.text}</p>
              <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                <div className="flex h-1.5 overflow-hidden rounded-full bg-white/[0.06]" aria-label={`Utterance ${i + 1} emotions`}>
                  {u.emotions.map((x) => (
                    <span key={x.label} style={{ width: `${x.confidence * 100}%`, background: emotionColor(x.label) }} />
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1 capitalize" style={{ color: emotionColor(e.label) }}>
                    {emotionEmoji(e.label)} {e.label} <span className="text-dim">{Math.round(e.confidence * 100)}%</span>
                  </span>
                  <span className="flex items-center gap-1 capitalize" style={{ color: sentimentColor(s.label) }}>
                    {sentimentEmoji(s.label)} {s.label}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function OutputShowcase() {
  const [tab, setTab] = useState<"visual" | "json">("visual");
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:items-start [&>*]:min-w-0">
      <div className="flex flex-col gap-6">
        <div>
          <div className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">7 emotions</div>
          <div className="flex flex-wrap gap-2">
            {EMOTIONS.map((e) => (
              <span
                key={e.id}
                className="flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm capitalize"
                style={{ borderColor: `color-mix(in srgb, ${e.color} 35%, transparent)`, background: `color-mix(in srgb, ${e.color} 10%, transparent)` }}
              >
                <span>{e.emoji}</span>
                {e.id}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">3 sentiments</div>
          <div className="flex flex-wrap gap-2">
            {SENTIMENTS.map((s) => (
              <span
                key={s.id}
                className="flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm capitalize"
                style={{ borderColor: `color-mix(in srgb, ${s.color} 35%, transparent)`, background: `color-mix(in srgb, ${s.color} 10%, transparent)` }}
              >
                <span>{s.emoji}</span>
                {s.id}
              </span>
            ))}
          </div>
        </div>
        <ul className="flex flex-col gap-3 text-sm text-muted">
          {[
            ["Per line, not per file", "Each utterance gets its own reading, with start and end times."],
            ["Top 3, with confidence", "You see how sure the model is, not just one label."],
            ["The transcript comes free", "Every line includes the text Whisper heard."],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/60" />
              <span>
                <span className="text-ink">{t}.</span> {d}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <div className="flex gap-1 rounded-lg bg-white/[0.04] p-1" role="tablist">
            {(["visual", "json"] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded-md px-3 py-1 text-xs transition ${tab === t ? "bg-white/10 text-ink" : "text-muted hover:text-ink"}`}
              >
                {t === "visual" ? "Visual" : "JSON response"}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-dim">sample · 24s clip</span>
        </div>
        {tab === "visual" ? <Visual /> : <Json />}
      </div>
    </div>
  );
}
