import { site } from "@/content/site";

/** Legacy — the previous edition and the official channels. */
export function Legacy() {
  return (
    <section aria-labelledby="legacy-heading" className="section bg-surface-alt">
      <div className="container-apple">
        <div className="reveal card relative overflow-hidden rounded-panel p-8 sm:p-12">
          <div
            className="orb right-[-8%] top-[-30%] h-[380px] w-[380px]"
            style={{
              background:
                "radial-gradient(circle at 40% 60%, rgba(0,113,227,0.14), transparent 65%)",
            }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[44ch]">
              <p className="eyebrow mb-4">While you wait</p>
              <h2 id="legacy-heading" className="title-section mb-4">
                Relive DD Robocon 2026.
              </h2>
              <p className="body-copy">
                Results, brackets, awards and the full story of the last national
                championship — live on the 2026 site.
              </p>
              <a
                href={site.links.ddr2026}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-liquid mt-8"
              >
                Visit DD Robocon 2026
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            {/* Official channels */}
            <div className="shrink-0">
              <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.06em] text-ink-2">
                Official ABU Robocon 2027 channels
              </p>
              <div className="flex gap-2.5">
                {[
                  {
                    label: "Instagram",
                    href: site.links.instagram,
                    path: "M7.5 2.5c-1.7 0-1.9 0-2.6.04-.7.03-1.1.15-1.4.25-.3.13-.6.28-.9.58-.3.3-.45.6-.58.9-.1.3-.22.7-.25 1.4C1.83 6.9 1.8 7.1 1.8 8.7s0 1.8.04 2.5c.03.7.15 1.1.25 1.4.13.3.28.6.58.9.3.3.6.45.9.58.3.1.7.22 1.4.25.7.03.9.04 2.5.04s1.8 0 2.5-.04c.7-.03 1.1-.15 1.4-.25.3-.13.6-.28.9-.58.3-.3.45-.6.58-.9.1-.3.22-.7.25-1.4.03-.7.04-.9.04-2.5s0-1.9-.04-2.6c-.03-.7-.15-1.1-.25-1.4a2.4 2.4 0 00-.58-.9 2.4 2.4 0 00-.9-.58c-.3-.1-.7-.22-1.4-.25-1.7-.03-1.9-.04-2.5-.04zm0 3.6a2.6 2.6 0 110 5.2 2.6 2.6 0 010-5.2zm0 1.1a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm3.4-1.3a.65.65 0 11-1.3 0 .65.65 0 011.3 0z",
                  },
                  {
                    label: "TikTok",
                    href: site.links.tiktok,
                    path: "M10.2 2.5c.35.9 1.1 1.55 2.05 1.65v2.1c-.75.05-1.5-.15-2.15-.55v3.9a3.85 3.85 0 11-3.85-3.85c.2 0 .4.02.6.05v2.15a1.75 1.75 0 101.2 1.65V2.5h2.15z",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — ABU Robocon 2027 (opens in new tab)`}
                    className="glass-chip card-lift flex h-11 w-11 items-center justify-center rounded-pill text-ink transition-colors duration-200 hover:text-accent"
                  >
                    <svg width="17" height="17" viewBox="0 0 16 16" aria-hidden="true">
                      <path d={social.path} fill="currentColor" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
