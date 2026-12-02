import { site } from "~/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2 ${className}`} aria-label="AffectLens home">
      <span className="lens-gradient relative h-6 w-6 rounded-full">
        <span className="absolute inset-[7px] rounded-full bg-bg" />
      </span>
      <span className="text-[15px] font-semibold tracking-tight">AffectLens</span>
    </a>
  );
}

const links = [
  { href: "#how", label: "How it works" },
  { href: "#output", label: "Output" },
  { href: "#api", label: "API" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <ul className="hidden items-center gap-7 text-[13px] text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={site.loginUrl}
            data-app-link="login"
            className="hidden rounded-lg px-3 py-1.5 text-[13px] text-muted transition hover:text-ink sm:block"
          >
            Log in
          </a>
          <a
            href={site.signupUrl}
            data-app-link="signup"
            className="rounded-lg bg-ink px-3 py-1.5 text-[13px] font-medium text-bg transition hover:bg-white"
          >
            Get API key
          </a>
        </div>
      </nav>
    </header>
  );
}
