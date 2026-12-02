import { CodeTabs } from "~/components/CodeTabs";
import { HeroDemo } from "~/components/HeroDemo";
import { Logo, Nav } from "~/components/Nav";
import { OutputShowcase } from "~/components/OutputShowcase";
import { Pipeline } from "~/components/Pipeline";
import { PausedNotice } from "~/components/PausedNotice";
import { Reveal } from "~/components/Reveal";
import { site } from "~/lib/site";

function SectionHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-3 font-mono text-xs tracking-wider text-dim uppercase">{eyebrow}</div>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </Reveal>
  );
}

const useCases = [
  {
    title: "User research",
    body: "Find the moment an interview turned. Jump straight to the lines where frustration, worry or delight showed up.",
    color: "var(--color-fear)",
  },
  {
    title: "Customer & sales calls",
    body: "Score recorded video calls line by line and surface the conversations that slid negative.",
    color: "var(--color-anger)",
  },
  {
    title: "Podcasts & creator video",
    body: "Map the emotional arc of an episode and pull the most expressive moments for clips.",
    color: "var(--color-joy)",
  },
  {
    title: "Research & teaching",
    body: "A working multimodal baseline for affective-computing projects, with open-source training code behind it.",
    color: "var(--color-sadness)",
  },
];

const errors = [
  ["401", "Missing or invalid API key"],
  ["400", "Unsupported file type, or file already analyzed"],
  ["403", "File was uploaded with a different key"],
  ["404", "No upload found for that key"],
  ["429", "Monthly quota used up"],
];

const faqs = [
  {
    q: "What exactly does AffectLens return?",
    a: "A list of utterances. Each one has a start time, an end time, the transcribed text, the top 3 emotions and the top 3 sentiments, each with a confidence between 0 and 1.",
  },
  {
    q: "Which emotions can it detect?",
    a: "Seven: anger, disgust, fear, joy, neutral, sadness and surprise. Sentiment is positive, neutral or negative.",
  },
  {
    q: "Why use video instead of just the transcript?",
    a: "The same words can carry very different feelings. AffectLens encodes the text, the audio and the video frames of every line separately, then fuses them, so tone of voice and facial expression count too.",
  },
  {
    q: "What was the model trained on?",
    a: "MELD, a public dataset of about 13,000 labelled lines of English multi-speaker TV dialogue. It works best on English conversation with visible speakers; expect lower accuracy on other languages, music, or footage without faces. Always read the confidence scores.",
  },
  {
    q: "Which video formats are supported?",
    a: ".mp4, .mov and .avi. You upload directly to storage with a signed URL, so the file never has to pass through your own server.",
  },
  {
    q: "How does the quota work?",
    a: "Each account gets 10,000 analysis requests per month. The counter resets 30 days after the last reset. When it runs out the API answers with HTTP 429.",
  },
  {
    q: "Can I run it myself?",
    a: "Yes. The model training and SageMaker deployment code (MIT licensed) and the Next.js app are both public on GitHub, so you can run the whole thing in your own AWS account.",
  },
];

export default function Home() {
  return (
    <div id="top" className="relative">
      <Nav />
      <PausedNotice />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28">
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal load>
                <a
                  href="#how"
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 text-xs text-muted transition hover:text-ink"
                >
                  <span className="flex gap-0.5" aria-hidden>
                    <span className="h-1.5 w-1.5 rounded-full bg-joy" />
                    <span className="h-1.5 w-1.5 rounded-full bg-fear" />
                    <span className="h-1.5 w-1.5 rounded-full bg-sadness" />
                  </span>
                  Text + audio + video, fused per line
                </a>
              </Reveal>
              <Reveal load delay={60}>
                <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl md:text-7xl">
                  Hear what they say.
                  <br />
                  <span className="text-spectrum font-serif font-normal italic">See how they feel.</span>
                </h1>
              </Reveal>
              <Reveal load delay={120}>
                <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  AffectLens is a video emotion API. Send a clip and get back every spoken line with its emotion
                  and sentiment, read from the words, the voice and the face at once.
                </p>
              </Reveal>
              <Reveal load delay={180} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={site.signupUrl}
            data-app-link="signup"
                  className="w-full rounded-xl bg-ink px-5 py-3 text-sm font-medium text-bg transition hover:bg-white sm:w-auto"
                >
                  Get your free API key
                </a>
                <a
                  href="#api"
                  className="w-full rounded-xl border border-line-strong px-5 py-3 text-sm font-medium text-ink transition hover:bg-white/5 sm:w-auto"
                >
                  See the API →
                </a>
              </Reveal>
              <Reveal load delay={220}>
                <p className="mt-4 text-xs text-dim">10,000 requests a month free · no card needed</p>
              </Reveal>
            </div>

            <Reveal load delay={260} className="mt-14 sm:mt-20">
              <HeroDemo />
            </Reveal>

            <Reveal load delay={320} className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-xs text-dim">
              <span className="text-muted">Under the hood</span>
              {["Whisper", "BERT", "R3D-18", "PyTorch", "AWS SageMaker"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </Reveal>
          </div>
        </section>

        {/* WHY MULTIMODAL */}
        <section className="border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
            <SectionHeader eyebrow="Why video" title={<>A transcript only tells you half of it.</>}>
              “Great, that’s just great” reads as positive on paper. Said through clenched teeth, it isn’t.
              AffectLens looks at how a line sounded and how the speaker looked before it decides.
            </SectionHeader>
            <Reveal className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="font-mono text-[11px] text-dim uppercase">Transcript only</div>
                <p className="mt-3 font-serif text-xl italic">“Great, that’s just great.”</p>
                <div className="mt-4 flex items-center gap-2 text-sm text-positive">👍 Reads as positive</div>
                <p className="mt-2 text-xs text-dim">Words alone miss sarcasm, hesitation and tone.</p>
              </div>
              <div className="rounded-2xl border border-line-strong bg-surface-2 p-5">
                <div className="font-mono text-[11px] text-dim uppercase">Words + voice + face</div>
                <p className="mt-3 font-serif text-xl italic">“Great, that’s just great.”</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  <span className="text-anger">😠 Anger</span>
                  <span className="text-negative">👎 Negative</span>
                </div>
                <p className="mt-2 text-xs text-dim">Tone and expression get a vote. (Illustrative example.)</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="scroll-mt-14 border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader eyebrow="How it works" title="Three signals, one reading per line.">
              Whisper splits the video into spoken lines. For each line, three encoders read the transcript, the
              frames and the audio. A fusion layer combines them, and two heads predict emotion and sentiment.
            </SectionHeader>
            <Reveal>
              <Pipeline />
            </Reveal>
          </div>
        </section>

        {/* OUTPUT */}
        <section id="output" className="scroll-mt-14 border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader eyebrow="Output" title="Every line, scored.">
              No single score for a whole video. You get a timeline you can search, chart and jump through.
            </SectionHeader>
            <Reveal>
              <OutputShowcase />
            </Reveal>
          </div>
        </section>

        {/* API */}
        <section id="api" className="scroll-mt-14 border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] [&>*]:min-w-0">
            <div>
              <SectionHeader eyebrow="API" title="Three requests. That’s the integration.">
                Authenticate with your secret key as a Bearer token. Videos go straight to storage through a signed
                URL, then one call returns the analysis.
              </SectionHeader>
              <Reveal>
                <ol className="flex flex-col gap-5">
                  {[
                    ["POST /api/upload-url", "Get a signed upload URL and a file key."],
                    ["PUT  <signed url>", "Upload the .mp4, .mov or .avi directly."],
                    ["POST /api/sentiment-inference", "Send the key, get the utterances back."],
                  ].map(([ep, d], i) => (
                    <li key={ep} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-xs text-muted">
                        {i + 1}
                      </span>
                      <div>
                        <code className="font-mono text-[13px] whitespace-pre text-ink">{ep}</code>
                        <p className="mt-1 text-sm text-muted">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="mt-10">
                  <div className="mb-3 text-xs font-medium tracking-wide text-muted uppercase">Errors you can handle</div>
                  <dl className="divide-y divide-line rounded-xl border border-line text-sm">
                    {errors.map(([code, msg]) => (
                      <div key={code} className="flex gap-4 px-4 py-2.5">
                        <dt className="w-10 font-mono text-surprise">{code}</dt>
                        <dd className="text-muted">{msg}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>
            <Reveal className="lg:pt-24">
              <CodeTabs />
            </Reveal>
          </div>
        </section>

        {/* USE CASES */}
        <section className="border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader eyebrow="Use cases" title="Wherever people talk on camera." />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {useCases.map((u, i) => (
                <Reveal key={u.title} delay={i * 60}>
                  <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition hover:border-line-strong">
                    <span className="block h-1 w-8 rounded-full transition-all group-hover:w-14" style={{ background: u.color }} />
                    <h3 className="mt-5 font-medium">{u.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{u.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="scroll-mt-14 border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <SectionHeader eyebrow="Pricing" title="Free while you build." />
            <div className="grid gap-4 md:grid-cols-2">
              <Reveal>
                <div className="relative h-full overflow-hidden rounded-2xl border border-line-strong bg-surface-2 p-8">
                  <div aria-hidden className="lens-gradient absolute -top-24 -right-24 h-48 w-48 rounded-full opacity-20 blur-3xl" />
                  <div className="text-sm text-muted">Hosted API</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-5xl font-semibold tracking-tight">$0</span>
                    <span className="text-muted">/ month</span>
                  </div>
                  <ul className="mt-6 flex flex-col gap-2.5 text-sm">
                    {[
                      "10,000 analysis requests every month",
                      "Personal secret API key",
                      "Dashboard to upload and inspect videos",
                      "Quota meter, resets every 30 days",
                      ".mp4, .mov and .avi",
                    ].map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <span className="text-positive">✓</span>
                        <span className="text-ink/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.signupUrl}
            data-app-link="signup"
                    className="mt-8 block rounded-xl bg-ink px-5 py-3 text-center text-sm font-medium text-bg transition hover:bg-white"
                  >
                    Create an account
                  </a>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="h-full rounded-2xl border border-line bg-surface p-8">
                  <div className="text-sm text-muted">Self-host</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-5xl font-semibold tracking-tight">$0</span>
                    <span className="text-muted">+ your AWS costs</span>
                  </div>
                  <ul className="mt-6 flex flex-col gap-2.5 text-sm">
                    {[
                      "PyTorch training code for the multimodal model",
                      "SageMaker training and endpoint scripts",
                      "Next.js app with auth, API keys and quotas",
                      "Run it in your own AWS account",
                    ].map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <span className="text-dim">✓</span>
                        <span className="text-ink/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.saasRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 block rounded-xl border border-line-strong px-5 py-3 text-center text-sm font-medium transition hover:bg-white/5"
                  >
                    View on GitHub
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-14 border-t border-line px-4 py-24 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr] [&>*]:min-w-0">
            <SectionHeader eyebrow="FAQ" title="Questions, answered." />
            <Reveal>
              <div className="divide-y divide-line border-y border-line">
                {faqs.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="text-dim transition group-open:rotate-45" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden border-t border-line px-4 py-28 sm:px-6">
          <div aria-hidden className="lens-gradient absolute top-1/2 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[90px]" />
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Point it at a video.{" "}
              <span className="text-spectrum font-serif font-normal italic">See what it feels.</span>
            </h2>
            <p className="mt-5 text-muted">Get a key in under a minute and run your first analysis today.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={site.signupUrl}
            data-app-link="signup"
                className="w-full rounded-xl bg-ink px-5 py-3 text-sm font-medium text-bg transition hover:bg-white sm:w-auto"
              >
                Get your free API key
              </a>
              <a
                href={site.loginUrl}
            data-app-link="login"
                className="w-full rounded-xl border border-line-strong px-5 py-3 text-sm font-medium transition hover:bg-white/5 sm:w-auto"
              >
                Log in
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 text-sm text-dim md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <Logo />
            <span className="text-xs">© 2026 AffectLens. Video emotion and sentiment API.</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            <a href={site.saasRepo} target="_blank" rel="noreferrer" className="hover:text-ink">
              App on GitHub
            </a>
            <a href={site.modelRepo} target="_blank" rel="noreferrer" className="hover:text-ink">
              Model architecture (MIT)
            </a>
            <a href={site.meldUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
              MELD dataset
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
