"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUp, At, InstagramLogo, MapPin } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { Squiggle } from "@/components/doodles";
import { scrollToId, scrollToTop } from "@/lib/scroll";

const NAV_LINKS = [
  { id: "about", key: "about" as const },
  { id: "work", key: "work" as const },
  { id: "book", key: "book" as const },
];

export function Footer() {
  const { t, lang } = useLanguage();
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const rangeRef = useRef({ start: 0, end: 1 });
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const compute = () => {
      const start = Math.max(0, el.offsetTop - window.innerHeight);
      const end = Math.max(
        start,
        document.documentElement.scrollHeight - window.innerHeight
      );
      rangeRef.current = { start, end };
    };
    compute();
    window.addEventListener("resize", compute);
    window.addEventListener("load", compute);
    return () => {
      window.removeEventListener("resize", compute);
      window.removeEventListener("load", compute);
    };
  }, []);

  const opacity = useTransform(scrollY, (y) => {
    if (reduce) return 1;
    const { start, end } = rangeRef.current;
    if (end <= start) return 1;
    return Math.min(1, Math.max(0, (y - start) / (end - start)));
  });

  const anchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <motion.footer
      ref={footerRef}
      style={{ opacity }}
      className="sticky bottom-0 z-0 border-t border-cream/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 pt-16 pb-10 md:px-8">
        <Squiggle className="h-4 w-44 text-sage/60" />

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <div className="flex flex-col leading-none text-cream">
              <span className="font-serif text-lg tracking-[0.28em] uppercase">
                Sanctuary
              </span>
              <span className="mt-1.5 flex items-center gap-1.5 font-sans text-[10px] tracking-[0.18em] uppercase text-mist">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse"
                  aria-hidden="true"
                />
                {t.header.tagline}
              </span>
            </div>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-mist">
              {lang === "en"
                ? "A quiet place for moving pictures. Filmed, directed and edited by one pair of hands."
                : "Ciche miejsce dla ruchomych obrazów. Nakręcone, wyreżyserowane i zmontowane przez jedną parę rąk."}
            </p>
            <p className="mt-6 font-hand text-3xl leading-none text-sage">
              {t.footer.signature}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-mist">
              {lang === "en" ? "Menu" : "Menu"}
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => anchor(e, item.id)}
                    className="text-mist transition-colors hover:text-cream"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-mist">
              {t.book.contactLabel}
            </p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-mist">
              <li>
                <a
                  href={`mailto:${t.book.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <At size={15} />
                  {t.book.email}
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/san_ctuaryy"
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <InstagramLogo size={15} />
                  {t.book.instagram}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={15} />
                {t.book.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-cream/10 pt-6">
          <p className="text-sm text-mist">
            © {year} Artur · {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-cream"
          >
            <ArrowUp size={16} />
            {t.footer.back}
          </button>
        </div>
      </div>
    </motion.footer>
  );
}
