"use client";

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

  const anchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="border-t border-cream/10">
      <div className="mx-auto max-w-[1400px] px-5 pt-16 pb-10 md:px-8">
        <Squiggle className="h-4 w-44 text-sage/60" />

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <div className="flex flex-col leading-none text-cream">
              <span className="font-serif text-2xl tracking-[0.28em] uppercase">
                Sanctuary
              </span>
              <span className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase text-mist">
                videography by Artur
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
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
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
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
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
    </footer>
  );
}
