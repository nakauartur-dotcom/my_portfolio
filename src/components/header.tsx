"use client";

import { useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  UserFocus,
  CalendarBlank,
  FilmReel,
  InstagramLogo,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/language-provider";
import { Squiggle } from "@/components/doodles";
import { useSpringy } from "@/components/springy";
import { scrollToId, startLenis, stopLenis } from "@/lib/scroll";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Language } from "@/i18n/translations";

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { id: "about", key: "about" as const },
  { id: "work", key: "work" as const },
  { id: "book", key: "book" as const },
];

const NAV_ICONS: Record<(typeof NAV_ITEMS)[number]["key"], typeof UserFocus> = {
  about: UserFocus,
  work: FilmReel,
  book: CalendarBlank,
};

function LangSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  const link = (code: Language, label: string) => (
    <Link
      href={`/${code}`}
      onClick={() => setLang(code)}
      className={`font-mono text-[11px] tracking-[0.22em] uppercase transition-colors ${
        lang === code ? "text-sage" : "text-mist hover:text-cream"
      } ${compact ? "px-1 py-2" : "px-2 py-2"}`}
      aria-current={lang === code ? "true" : undefined}
    >
      {label}
    </Link>
  );

  return (
    <div
      className={`flex items-center ${compact ? "" : "border border-cream/15"}`}
      role="group"
      aria-label="Language"
    >
      {link("en", "EN")}
      {!compact && <span className="h-3.5 w-px bg-cream/15" aria-hidden="true" />}
      {link("pl", "PL")}
    </div>
  );
}

export function Header() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const ctaRef = useSpringy<HTMLAnchorElement>(1.08);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    if (reduce) return;
    const el = headerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const showAnim = gsap
        .from(el, { yPercent: -110, paused: true, duration: 0.35, ease: "power2.out" })
        .progress(1);

      ScrollTrigger.create({
        start: "top top",
        end: "max",
        onUpdate: (self) => {
          if (openRef.current) return;
          if (self.direction === -1) showAnim.play();
          else if (self.scroll() > 0) showAnim.reverse();
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reduce]);

  useEffect(() => {
    openRef.current = open;
    if (open) {
      stopLenis();
      document.body.style.overflow = "hidden";
    } else {
      startLenis();
      document.body.style.overflow = "";
    }
    return () => {
      startLenis();
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useLayoutEffect(() => {
    const overlay = menuOverlayRef.current;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const linksEl = linksRef.current;
    if (!overlay || !backdrop || !panel || !linksEl) return;

    const d = reduce ? 0 : 0.3;
    const tl = gsap.timeline({ paused: true });
    tl.to(backdrop, { autoAlpha: 1, duration: d, ease: "power2.out" }, 0);
    tl.fromTo(
      panel,
      { autoAlpha: 0, yPercent: -10, scale: 0.6 },
      {
        autoAlpha: 1,
        yPercent: 0,
        scale: 1,
        duration: d,
        ease: "back.out(2)",
        transformOrigin: "top right",
      },
      0.1
    );
    tl.from(
      gsap.utils.toArray<HTMLElement>("a", linksEl),
      {
        opacity: 0,
        y: 6,
        duration: d,
        ease: "power2.out",
        stagger: reduce ? 0 : 0.05,
      },
      0.22
    );
    tlRef.current = tl;
    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [reduce]);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (open) tl.timeScale(1).play();
    else tl.timeScale(1).reverse();
  }, [open]);

  const anchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    startLenis();
    scrollToId(id);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled ? "bg-night/85 backdrop-blur-md border-b border-cream/10" : "bg-transparent"
        }`}
      >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-[72px] md:px-8">
        <a
          href="#top"
          onClick={(e) => anchor(e, "top")}
          className="group relative flex items-center gap-3 text-cream"
        >
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-[0.28em] uppercase">
              Sanctuary
            </span>
            <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] uppercase text-mist">
              <span
                className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse"
                aria-hidden="true"
              />
              {t.header.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.key];
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => anchor(e, item.id)}
                className="group relative flex items-center gap-2 text-sm text-mist transition-colors hover:text-cream"
              >
                <Icon size={15} className="text-mist/70 transition-colors group-hover:text-sage" />
                {t.nav[item.key]}
                <span
                  className="absolute -bottom-2.5 left-0 h-2 w-full scale-x-0 text-sage opacity-0 transition-all duration-300 group-hover:scale-x-100 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Squiggle className="h-full w-full" />
                </span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href="https://instagram.com/san_ctuaryy"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center border border-cream/15 text-mist transition-colors hover:border-sage/50 hover:text-sage"
          >
            <InstagramLogo size={18} />
          </a>
          <LangSwitcher />
          <a
            href="#book"
            ref={ctaRef}
            onClick={(e) => anchor(e, "book")}
            className="bg-sage px-4 py-2.5 text-sm font-medium text-night transition-colors hover:bg-cream"
          >
            {t.header.cta}
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LangSwitcher compact />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center text-cream"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <div className="relative h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-cream transition-transform duration-300 ${
                  open ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6.5px] h-px w-full bg-cream transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[13px] h-px w-full bg-cream transition-transform duration-300 ${
                  open ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>
      </header>

      <div
        ref={menuOverlayRef}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed inset-0 z-30 md:hidden ${
          open ? "" : "pointer-events-none"
        }`}
      >
        <div
          ref={backdropRef}
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-night/85 opacity-0 backdrop-blur-sm"
        />
        <div
          ref={panelRef}
          className="absolute right-4 top-[68px] w-[min(90vw,360px)] border border-cream/15 bg-ember opacity-0 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.65)]"
        >
          <nav ref={linksRef} className="flex flex-col" aria-label="Mobile">
            {NAV_ITEMS.map((item, i) => {
              const Icon = NAV_ICONS[item.key];
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  tabIndex={open ? 0 : -1}
                  onClick={(e) => anchor(e, item.id)}
                  className="flex items-center justify-between gap-4 border-b border-cream/10 px-6 py-5 font-serif text-3xl text-cream transition-colors hover:text-sage last:border-b-0"
                >
                  <span className="flex items-center gap-4">
                    <Icon size={20} className="text-sage" />
                    {t.nav[item.key]}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-mist">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              );
            })}
          </nav>
          <div className="p-4">
            <a
              href="#book"
              tabIndex={open ? 0 : -1}
              onClick={(e) => anchor(e, "book")}
              className="flex w-full items-center justify-center gap-2 bg-sage px-6 py-3.5 text-base font-medium text-night transition-colors hover:bg-cream"
            >
              {t.header.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
