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
          <EquipmentShowcase label={t.about.kitLabel} kit={t.about.kit} />
        </div>
      </div>
    </section>
  );
}