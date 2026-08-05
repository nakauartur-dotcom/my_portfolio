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
          </div>
        </div>

        <div className="md:col-span-7 md:pl-10 lg:pl-16">
          <EquipmentShowcase kit={t.about.kit} />
        </div>
      </div>
    </section>
  );
}