"use client";

import {
  Aperture,
  FrameCorners,
  Lightning,
  Microphone,
  VideoCamera,
} from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { RichHeading } from "@/components/rich-heading";
import { SectionHeading } from "@/components/section-heading";

const KIT_ICONS = [VideoCamera, Aperture, FrameCorners, Lightning, Microphone];

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-24 md:px-8 md:pt-36"
    >
      <SectionHeading
        index="01"
        label={t.about.label}
        title={
          <RichHeading
            as="span"
            segments={t.about.title}
            className="font-serif text-4xl leading-[1.08] tracking-tight text-cream md:text-6xl"
          />
        }
      />

      <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:gap-6">
        <div className="relative md:col-span-5">
          <Reveal>
            <p className="max-w-[65ch] text-lg leading-relaxed text-mist md:text-xl">
              {t.about.p1}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-mist">
              {t.about.p2}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-9 font-hand text-3xl leading-none text-sage md:text-4xl">
              {t.about.note}
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-10 lg:pl-16">
          <Reveal delay={0.05}>
            <div className="relative -rotate-1 border border-cream/15 bg-night p-5 shadow-[10px_10px_0_rgba(23,16,10,0.85)] md:p-7">
              <div className="-mt-1 mb-8 flex items-center gap-4">
                <span
                  className="h-3.5 w-16 shrink-0 -rotate-2 bg-sage/85"
                  aria-hidden="true"
                />
                <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
                  {t.about.kitLabel}
                </span>
                <span
                  className="h-3.5 flex-1 rotate-2 opacity-80"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg,#a6bb98 0px,#a6bb98 10px,#17100a 10px,#17100a 20px)",
                  }}
                />
              </div>

              <ul className="flex flex-col">
                {t.about.kit.map((item, i) => {
                  const Icon = KIT_ICONS[i % KIT_ICONS.length];
                  return (
                    <li
                      key={item.title}
                      className="border-t border-dashed border-cream/15 py-5 first:border-t-0"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-cream/15 text-sage">
                          <Icon size={22} weight="regular" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
                            {item.title}
                          </p>
                          <p className="mt-1 font-serif text-lg leading-snug text-cream md:text-xl">
                            {item.value}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-mist">{item.note}</p>
                        </div>
                        <span className="ml-auto shrink-0 font-mono text-[10px] tracking-[0.2em] text-mist/50">
                          0{i + 1}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p
                className="mt-2 border-t border-cream/10 pt-3 font-mono text-[9px] uppercase tracking-[0.4em] text-mist/50"
                aria-hidden="true"
              >
                PROD · DIR · CAM · EDIT — ONE PAIR OF HANDS
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="film-base relative mt-24 h-12 overflow-hidden" aria-hidden="true">
        <div className="film-holes absolute left-0 right-0 top-1.5" />
        <div className="film-holes absolute bottom-1.5 left-0 right-0" />
      </div>
    </section>
  );
}