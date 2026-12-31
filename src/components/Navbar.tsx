"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

/** Navigation: Home + DDR 2026 (previous edition). Glass on scroll. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ticking = useRef(false);

  // rAF-throttled scroll state — one listener, class toggle only
  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        ticking.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock + Esc while the mobile sheet is open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <header
      className={`glass-nav ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""} fixed inset-x-0 top-0 z-50`}
    >
      <nav
        aria-label="Primary"
        className="container-apple flex h-[var(--nav-h)] items-center justify-between gap-4"
      >
        {/* Brand: triple institutional identity + wordmark */}
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2.5 rounded-lg"
          aria-label="DD Robocon 2027 — home"
        >
          <span className="flex items-center gap-2.5">
            <Image src="/brand/iit-delhi.png" alt="IIT Delhi" width={42} height={32} className="h-8 w-auto object-contain" />
            <Image src="/brand/dd.png" alt="Doordarshan" width={38} height={32} className="h-8 w-auto object-contain" />
            <Image src="/brand/stpi.png" alt="STPI" width={52} height={28} className="h-7 w-auto object-contain" />
          </span>
          <span className="hidden text-[15px] font-semibold tracking-[-0.01em] text-ink sm:inline">
            DD Robocon <span className="text-accent">2027</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className="rounded-pill px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-soft hover:text-accent"
          >
            Home
          </Link>
          <Link
            href="/important-dates"
            className="rounded-pill px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-soft hover:text-accent"
          >
            Important Dates
          </Link>
          <Link
            href="/newsletter"
            className="rounded-pill px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-soft hover:text-accent"
          >
            Newsletter
          </Link>
          <a
            href={site.links.ddr2026}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-pill px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-soft hover:text-accent"
          >
            DDR 2026
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
              className="text-ink-3 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            >
              <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-ink transition-colors duration-200 hover:bg-accent-soft md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M2.5 6h15M2.5 14h15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile sheet — solid canvas, large type, staggered reveal */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-[var(--nav-h)] bottom-0 z-40 flex flex-col bg-canvas px-[var(--gutter)] pb-10 pt-6 transition-[visibility] duration-500 md:hidden ${
          open ? "visible" : "invisible"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-2">
          {[
            { label: "Home", href: "/" },
            { label: "Important Dates", href: "/important-dates" },
            { label: "Newsletter", href: "/newsletter" },
            { label: "DDR 2026", href: site.links.ddr2026, external: true },
          ].map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={close}
              className="flex min-h-14 items-center justify-between rounded-2xl px-4 text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors duration-200 hover:bg-accent-soft hover:text-accent"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(16px)",
                transitionDelay: open ? `${i * 40 + 60}ms` : "0ms",
                transitionProperty: "opacity, transform",
                transitionDuration: "420ms",
                transitionTimingFunction: "var(--ease-reveal)",
              }}
            >
              {link.label}
              {link.external && (
                <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="text-ink-3">
                  <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </Link>
          ))}
        </nav>
        <p className="mt-auto text-sm text-ink-2">
          DD Robocon 2027 · India&apos;s national robotics championship
        </p>
      </div>
    </header>
  );
}
