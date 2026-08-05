"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { useLanguage } from "@/components/language-provider";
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
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 88]);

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
      className="relative flex min-h-[83dvh] items-end overflow-hidden md:min-h-[100dvh]"
    >
      <motion.div
        ref={photoRef}
        style={{ y: reduce ? 0 : photoY }}
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] as const }}
        className="absolute inset-x-0 top-0 z-0 h-[56.3vw] md:top-[-16%] md:bottom-[-16%] md:h-auto"
      >
        <Image
          src="/media/hero.webp"
          alt="Portrait of the videographer, Artur"
          fill
          preload
          unoptimized
          sizes="100vw"
          className="object-contain md:object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-night to-transparent md:hidden" />
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-night/80 via-night/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-night via-night/45 to-night/10" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-night/70 via-night/25 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[55dvh] bg-gradient-to-t from-night to-transparent md:hidden" />

      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-8 pb-6 md:px-8 md:pt-36 md:pb-24"
      >
        <motion.div variants={item} className="max-w-[58ch]">
          <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-cream sm:text-6xl lg:text-7xl">
            <span className="block">{t.hero.title.line1}</span>
            <span className="block italic text-sage">{t.hero.title.line2}</span>
          </h1>
          <p className="mt-5 max-w-[50ch] text-pretty text-base leading-relaxed text-mist md:mt-7 md:text-lg">
            {t.hero.sub}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-10">
            <button
              type="button"
              ref={primaryRef}
              onClick={() => scrollTo("book")}
              className="flex-1 border border-transparent bg-sage px-7 py-3.5 text-base font-medium text-night transition-colors hover:bg-cream sm:min-w-52 sm:flex-none"
            >
              {t.hero.ctaPrimary}
            </button>
            <button
              type="button"
              ref={secondaryRef}
              onClick={() => scrollTo("work")}
              className="flex-1 border border-cream/25 bg-night/30 px-7 py-3.5 text-base text-cream backdrop-blur-sm transition-colors hover:border-cream/50 hover:bg-cream/10 sm:min-w-52 sm:flex-none"
            >
              {t.hero.ctaSecondary}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}