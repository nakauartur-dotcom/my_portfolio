"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "@/components/language-provider";
import { PolaroidFrame } from "@/components/polaroid-frame";
import { useSpringy } from "@/components/springy";
import { scrollToId } from "@/lib/scroll";

function scrollTo(id: string) {
  scrollToId(id);
}

export function Hero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const primaryRef = useSpringy<HTMLButtonElement>(1.08);
  const secondaryRef = useSpringy<HTMLButtonElement>(1.05);

  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [56, -56]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 px-5 pt-24 pb-16 md:grid-cols-12 md:gap-6 md:px-8"
      >
        <motion.div variants={item} className="md:col-span-6">
          <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            <span className="block">{t.hero.title.line1}</span>
            <span className="block italic text-sage">{t.hero.title.line2}</span>
          </h1>
          <p className="mt-7 max-w-[52ch] text-pretty text-base leading-relaxed text-mist md:text-lg">
            {t.hero.sub}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              ref={primaryRef}
              onClick={() => scrollTo("book")}
              className="bg-sage px-7 py-3.5 text-base font-medium text-night transition-colors hover:bg-cream"
            >
              {t.hero.ctaPrimary}
            </button>
            <button
              type="button"
              ref={secondaryRef}
              onClick={() => scrollTo("work")}
              className="border border-cream/20 px-7 py-3.5 text-base text-cream transition-colors hover:border-cream/50 hover:bg-cream/5"
            >
              {t.hero.ctaSecondary}
            </button>
          </div>
        </motion.div>

        <div className="md:col-span-6 md:pl-10 lg:pl-16">
          <motion.div
            ref={photoRef}
            style={{ y: reduce ? 0 : photoY }}
            initial={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] as const, delay: 0.5 }}
          >
                        <div className="relative -rotate-1 bg-night p-3 pb-4 shadow-[8px_8px_0_rgba(23,16,10,0.9)]">
              <PolaroidFrame className="pointer-events-none absolute -inset-2 z-10 h-[calc(100%+16px)] w-[calc(100%+16px)] text-sage" />
              <div className="relative aspect-[4/5] overflow-hidden bg-ember">
                <Image
                  src="/media/hero.png"
                  alt="Portrait of the videographer"
                  fill
                  preload
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 46vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
              </div>
              <Image
                src="/media/push-pins-cream.png"
                alt=""
                width={40}
                height={40}
                unoptimized
                className="absolute -top-1 right-0 z-20 h-10 w-10 -rotate-12 drop-shadow-[0_3px_5px_rgba(0,0,0,0.5)]"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
