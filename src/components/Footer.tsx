import Image from "next/image";
import { about, footer, site } from "@/content/site";

/** Footer — secretariat, links, and the designer credit carried from DD Robocon identity. */
export function Footer() {
  return (
    <footer aria-label="Site footer" className="border-t border-hairline bg-surface">
      <div className="container-apple grid gap-12 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        {/* Secretariat */}
        <div>
          <div className="flex items-center gap-2.5">
            {about.institutions.map((org) => (
              <Image
                key={org.name}
                src={org.logo}
                alt={`${org.name} logo`}
                width={44}
                height={36}
                className="h-9 w-auto object-contain"
              />
            ))}
          </div>
          <p className="mt-6 text-[15px] font-semibold tracking-[-0.01em] text-ink">
            {footer.secretariat.name}
          </p>
          <address className="mt-2 max-w-[38ch] text-[14px] not-italic leading-relaxed text-ink-2">
            {footer.secretariat.address}
          </address>
        </div>

        {/* Links */}
        <nav aria-label="Footer">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-2">
            Links
          </p>
          <ul className="space-y-1">
            {[
              { label: "Home", href: "/" },
              { label: "Important Dates", href: "/important-dates" },
              { label: "Newsletter", href: "/newsletter" },
              { label: "Rulebook v1.1 (PDF)", href: site.links.rulebook, external: true },
              { label: "ABU Robocon 2027", href: site.links.abuSite, external: true },
              { label: "DD Robocon 2026", href: site.links.ddr2026, external: true },
              { label: "Official trailer", href: site.links.trailer, external: true },
            ].map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex min-h-9 items-center rounded-lg text-[14px] text-ink-2 transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-2">
            Contact
          </p>
          <ul className="space-y-1">
            <li>
              <a
                href={`tel:${footer.secretariat.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex min-h-9 items-center rounded-lg text-[14px] text-ink-2 transition-colors duration-200 hover:text-accent"
              >
                {footer.secretariat.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${footer.secretariat.email}`}
                className="inline-flex min-h-9 items-center rounded-lg text-[14px] text-ink-2 transition-colors duration-200 hover:text-accent"
              >
                {footer.secretariat.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-hairline">
        <div className="container-apple flex flex-col gap-2 py-6 text-[13px] text-ink-2 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026–27, {footer.copyright}</p>
          <p>
            Website created and designed by{" "}
            <a
              href={footer.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink transition-colors duration-200 hover:text-accent"
            >
              {footer.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
