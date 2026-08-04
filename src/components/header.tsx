"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CalendarBlank,
  FilmReel,
  FilmSlate,
  Images,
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

const NAV_ICONS: Record<(typeof NAV_ITEMS)[number]["key"], typeof Images> = {
  about: Images,
  work: FilmReel,
  book: CalendarBlank,
};

function LangSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  const button = (code: Language, label: string) => (
    <button
      type="button"
      onClick={() => setLang(code)}
      className={`font-mono text-[11px] tracking-[0.22em] uppercase transition-colors ${
        lang === code
          ? "text-sage"
          : "text-mist hover:text-cream"
      } ${compact ? "px-1 py-2" : "px-2 py-2"}`}
      aria-pressed={lang === code}
      aria-label={code === "en" ? "English" : "Polski"}
    >
      {label}
    </button>
  );

  return (
    <div
      className={`flex items-center ${compact ? "" : "border border-cream/15"}`}
      role="group"
      aria-label="Language"
    >
      {button("en", "EN")}
      <span className="h-3.5 w-px bg-cream/15" aria-hidden="true" />
      {button("pl", "PL")}
    </div>
  );
}

export function Header() {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const ctaRef = useSpringy<HTMLAnchorElement>(1.08);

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

  const anchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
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
          className="group flex items-center gap-3 text-cream"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-cream/25 bg-ember text-sage transition-transform duration-500 ease-out group-hover:-rotate-12">
            <FilmSlate size={20} weight="fill" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg tracking-[0.28em] uppercase">
              Sanctuary
            </span>
            <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] uppercase text-mist">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
              videography by Artur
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

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-16 z-30 flex flex-col bg-night px-5 pt-10 md:hidden"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile">
              {NAV_ITEMS.map((item) => {
                const Icon = NAV_ICONS[item.key];
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => anchor(e, item.id)}
                    className="flex items-center gap-4 font-serif text-4xl text-cream transition-colors hover:text-sage"
                  >
                    <Icon size={22} className="text-sage" />
                    {t.nav[item.key]}
                  </a>
                );
              })}
            </nav>
            <a
              href="#book"
              onClick={(e) => anchor(e, "book")}
              className="mt-10 inline-flex w-fit bg-sage px-6 py-3.5 text-base font-medium text-night"
            >
              {t.header.cta}
            </a>
            <p className="mt-auto pb-8 font-hand text-3xl leading-none text-sage">
              {lang === "en" ? "keep this feeling" : "zachowaj to uczucie"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
