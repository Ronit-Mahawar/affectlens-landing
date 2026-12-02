"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "~/lib/site";

type Intent = "login" | "signup";

/**
 * While the model endpoint is paused, any link marked with
 * data-app-link="login" | "signup" opens this notice instead of the app.
 */
export function PausedNotice() {
  const ref = useRef<HTMLDialogElement>(null);
  const [intent, setIntent] = useState<Intent>("signup");
  const [href, setHref] = useState<string>(site.signupUrl);

  useEffect(() => {
    if (!site.modelPaused) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[data-app-link]");
      if (!link) return;
      e.preventDefault();
      setIntent(link.dataset.appLink === "login" ? "login" : "signup");
      setHref(link.href);
      ref.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!site.modelPaused) return null;

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="paused-title"
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="m-auto w-[calc(100%-32px)] max-w-md rounded-2xl border border-line-strong bg-surface p-0 text-ink shadow-2xl shadow-black/70 backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-6 sm:p-7">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-white/5 hover:text-ink"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-surprise/30 bg-surprise/10 px-2.5 py-1 font-mono text-[11px] text-surprise">
          <span className="blink h-1.5 w-1.5 rounded-full bg-surprise" />
          Model endpoint paused
        </div>

        <h2 id="paused-title" className="mt-4 text-xl font-semibold tracking-tight">
          {intent === "login" ? "Logging in is unavailable right now" : "The model is paused right now"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          AffectLens runs on a dedicated GPU server (AWS SageMaker) that bills by the hour, so it’s switched off
          when it isn’t being demoed. {intent === "login" ? "Logging in" : "Signing up"} and running analyses will
          be back as soon as the endpoint is turned on again.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          In the meantime, everything on this page shows the real output format, and the full code is on GitHub.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <a
            href="#output"
            onClick={close}
            className="flex-1 rounded-xl bg-ink px-4 py-2.5 text-center text-sm font-medium text-bg transition hover:bg-white"
          >
            See sample output
          </a>
          <a
            href={site.saasRepo}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-xl border border-line-strong px-4 py-2.5 text-center text-sm font-medium transition hover:bg-white/5"
          >
            View code on GitHub
          </a>
        </div>

        {site.appConfigured && (
          <a href={href} className="mt-4 block text-center text-xs text-dim transition hover:text-muted">
            Continue to {intent === "login" ? "log in" : "sign up"} anyway →
          </a>
        )}
      </div>
    </dialog>
  );
}
