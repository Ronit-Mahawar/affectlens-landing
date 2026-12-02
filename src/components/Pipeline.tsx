const encoders = [
  {
    signal: "Text",
    question: "What was said",
    model: "BERT base",
    detail: "tokens → 768 → 128",
    color: "var(--color-joy)",
  },
  {
    signal: "Video",
    question: "How it looked",
    model: "R3D-18",
    detail: "30 frames → 128",
    color: "var(--color-fear)",
  },
  {
    signal: "Audio",
    question: "How it sounded",
    model: "1D CNN",
    detail: "64 mel bands → 128",
    color: "var(--color-sadness)",
  },
];

function Connector({ color = "rgb(255 255 255 / 0.5)", delay = 0 }: { color?: string; delay?: number }) {
  return (
    <div aria-hidden className="relative flex shrink-0 items-center justify-center">
      {/* vertical on mobile */}
      <div className="h-6 w-px bg-line-strong lg:hidden" />
      {/* horizontal on desktop */}
      <div className="relative hidden h-px w-8 overflow-hidden bg-line-strong lg:block xl:w-12">
        <span className="packet" style={{ background: color, animationDelay: `${delay}ms`, boxShadow: `0 0 8px ${color}` }} />
      </div>
    </div>
  );
}

function Box({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-line-strong bg-surface-2/80 p-4 ${className}`}>
      {children}
    </div>
  );
}

export function Pipeline() {
  return (
    <div className="flex flex-col items-stretch lg:flex-row lg:items-center">
      <Box className="lg:w-28 xl:w-32">
        <div className="font-mono text-[10px] tracking-wider text-dim uppercase">Input</div>
        <div className="mt-1 text-sm font-medium">Your video</div>
        <div className="mt-1 text-xs text-muted">.mp4 · .mov · .avi</div>
      </Box>

      <Connector />

      <Box className="lg:w-36 xl:w-40">
        <div className="font-mono text-[10px] tracking-wider text-dim uppercase">Split</div>
        <div className="mt-1 text-sm font-medium">Whisper</div>
        <div className="mt-1 text-xs text-muted">Transcribes and cuts the clip into timestamped lines</div>
      </Box>

      <Connector />

      <div className="flex flex-1 flex-col gap-2">
        {encoders.map((e, i) => (
          <div key={e.signal} className="flex items-center">
            <Box className="flex-1 !p-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: e.color }} />
                <span className="text-sm font-medium">{e.signal}</span>
                <span className="ml-auto font-mono text-[11px] whitespace-nowrap text-ink/70">{e.model}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-3 text-xs">
                <span className="text-muted">{e.question}</span>
                <span className="font-mono text-[11px] text-dim">{e.detail}</span>
              </div>
            </Box>
            <div className="hidden lg:block">
              <Connector color={e.color} delay={i * 600} />
            </div>
          </div>
        ))}
      </div>

      <div className="lg:hidden">
        <Connector />
      </div>

      <Box className="lg:w-32 xl:w-40">
        <div className="font-mono text-[10px] tracking-wider text-dim uppercase">Fuse</div>
        <div className="mt-1 text-sm font-medium">Fusion layer</div>
        <div className="mt-1 font-mono text-[11px] text-muted">3 × 128 → 256</div>
        <div className="mt-2 flex gap-1" aria-hidden>
          {encoders.map((e) => (
            <span key={e.signal} className="h-1 flex-1 rounded-full" style={{ background: e.color }} />
          ))}
        </div>
      </Box>

      <Connector />

      <div className="flex flex-col gap-2 lg:w-36 xl:w-44">
        <Box className="!p-3">
          <div className="text-sm font-medium">Emotion</div>
          <div className="mt-2 flex gap-1" aria-label="7 emotion classes">
            {["joy", "surprise", "anger", "disgust", "fear", "sadness", "neutral"].map((c) => (
              <span key={c} className="h-2.5 flex-1 rounded-sm" style={{ background: `var(--color-${c})` }} />
            ))}
          </div>
          <div className="mt-1.5 font-mono text-[11px] text-dim">7 classes</div>
        </Box>
        <Box className="!p-3">
          <div className="text-sm font-medium">Sentiment</div>
          <div className="mt-2 flex gap-1" aria-label="3 sentiment classes">
            {["positive", "neutral", "negative"].map((c) => (
              <span key={c} className="h-2.5 flex-1 rounded-sm" style={{ background: `var(--color-${c})` }} />
            ))}
          </div>
          <div className="mt-1.5 font-mono text-[11px] text-dim">3 classes</div>
        </Box>
      </div>
    </div>
  );
}
