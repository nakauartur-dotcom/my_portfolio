"use client";

import { useLanguage } from "@/components/language-provider";
import { EquipmentShowcase } from "@/components/equipment-showcase";
import { Reveal } from "@/components/reveal";
import { RichHeading } from "@/components/rich-heading";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-6 md:px-8 md:pt-36"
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
          <div className="md:sticky md:top-24">
            <Reveal>
              <RichHeading
                as="p"
                segments={t.about.p1}
                className="max-w-[58ch] text-xl leading-relaxed text-mist md:text-2xl md:leading-relaxed"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <RichHeading
                as="p"
                segments={t.about.p2}
                className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist md:text-xl"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <RichHeading
                as="p"
                segments={t.about.p3}
                className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mist md:text-xl"
              />
            </Reveal>
            <Reveal delay={0.3}>
              <ul className="mt-10 flex flex-col md:mt-12">
                {t.about.stats.map((s) => (
                  <li
                    key={s.num}
                    className="flex items-baseline justify-between gap-6 border-t border-cream/10 py-5 last:border-b md:py-6"
                  >
                    <span className="flex items-baseline gap-4 md:gap-5">
                      <span className="font-sans text-[11px] tracking-[0.2em] text-sage">
                        {s.num}
                      </span>
                      <span className="font-serif text-2xl leading-tight text-cream md:text-3xl">
                        {s.value}
                      </span>
                    </span>
                    <span className="text-right font-sans text-sm leading-relaxed text-mist md:text-base">
                      {s.label}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-7 md:pl-10 lg:pl-16">
          <EquipmentShowcase kit={t.about.kit} />
        </div>
      </div>
    </section>
  );
}