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
                Follow DD Robocon
              </p>
              <div className="flex gap-2.5">
                {[
                  {
                    label: "YouTube",
                    href: site.links.youtube,
                    path: "M15.666 4.124a2.01 2.01 0 0 0-1.415-1.424C13.003 2.363 8 2.363 8 2.363s-5.003 0-6.25.337A2.01 2.01 0 0 0 .335 4.124C.001 5.38 0 8 0 8s.001 2.62.335 3.876a2.01 2.01 0 0 0 1.415 1.424c1.247.337 6.25.337 6.25.337s5.003 0 6.251-.337a2.01 2.01 0 0 0 1.415-1.424C16 10.62 16 8 16 8s0-2.62-.334-3.876zM6.363 10.379V5.621L10.545 8l-4.182 2.379z",
                  },
                  {
                    label: "Instagram",
                    href: site.links.instagram,
                    path: "M7.5 2.5c-1.7 0-1.9 0-2.6.04-.7.03-1.1.15-1.4.25-.3.13-.6.28-.9.58-.3.3-.45.6-.58.9-.1.3-.22.7-.25 1.4C1.83 6.9 1.8 7.1 1.8 8.7s0 1.8.04 2.5c.03.7.15 1.1.25 1.4.13.3.28.6.58.9.3.3.6.45.9.58.3.1.7.22 1.4.25.7.03.9.04 2.5.04s1.8 0 2.5-.04c.7-.03 1.1-.15 1.4-.25.3-.13.6-.28.9-.58.3-.3.45-.6.58-.9.1-.3.22-.7.25-1.4.03-.7.04-.9.04-2.5s0-1.9-.04-2.6c-.03-.7-.15-1.1-.25-1.4a2.4 2.4 0 00-.58-.9 2.4 2.4 0 00-.9-.58c-.3-.1-.7-.22-1.4-.25-1.7-.03-1.9-.04-2.5-.04zm0 3.6a2.6 2.6 0 110 5.2 2.6 2.6 0 010-5.2zm0 1.1a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm3.4-1.3a.65.65 0 11-1.3 0 .65.65 0 011.3 0z",
                  },
                  {
                    label: "Facebook",
                    href: site.links.facebook,
                    path: "M16 8.049c0-4.418-3.582-8-8-8s-8 3.582-8 8c0 3.993 2.925 7.303 6.75 7.903v-5.59H4.719v-2.313h2.031V6.287c0-2.005 1.195-3.113 3.022-3.113.875 0 1.791.157 1.791.157v1.969h-1.14c-.994 0-1.304.617-1.304 1.249v1.5h2.219l-.355 2.313h-1.864v5.59C13.075 15.351 16 12.041 16 8.049z",
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} — DD Robocon (opens in new tab)`}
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
