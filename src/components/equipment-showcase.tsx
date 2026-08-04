"use client";

import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import {
  Aperture,
  FrameCorners,
  Lightning,
  Microphone,
  VideoCamera,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Squiggle } from "@/components/doodles";

gsap.registerPlugin(ScrollTrigger);

const KIT_ICONS = [VideoCamera, Aperture, FrameCorners, Lightning, Microphone];

function RoughRing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" className={className}>
      <path
        d="M28 6.5C15.6 6.5 5.4 15.2 5.4 26.2 5.4 38 15.6 49 28 49c12.4 0 22.6-11 22.6-22.8C50.6 15.2 40.4 6.5 28 6.5Z"
        strokeWidth="3"
      />
      <path
        d="M28 10.5c-10.6 0-19.4 7.6-19.4 16.9C8.6 37.4 17.4 45 28 45s19.4-7.6 19.4-17.6C47.4 18.1 38.6 10.5 28 10.5Z"
        strokeWidth="2"
        opacity="0.45"
        transform="translate(1.2 1.2)"
      />
    </svg>
  );
}

export function EquipmentShowcase({
  label,
  kit,
}: {
  label: string;
  kit: { title: string; value: string; note: string }[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const rows = gsap.utils.toArray<HTMLElement>(".eq-row", root);
    const slides = gsap.utils.toArray<HTMLElement>(".eq-slide", root);
    const fill = root.querySelector<HTMLElement>(".eq-fill");
    if (!rows.length) return;

    if (reduce) {
      gsap.set(slides[0], { autoAlpha: 1 });
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "+=" + rows.length * 45 + "%",
        pin: true,
        scrub: true,
      },
    });

    gsap.set(fill, { scaleY: 1 / rows.length, transformOrigin: "top left" });
    gsap.set(rows[0], { autoAlpha: 1 });
    gsap.set(rows.slice(1), { autoAlpha: 0.3 });
    gsap.set(slides[0], { autoAlpha: 1 });

    rows.forEach((row, i) => {
      if (i === 0) return;
      const prev = rows[i - 1];
      tl.set(row, { autoAlpha: 1 }, 0.5 * i)
        .set(prev, { autoAlpha: 0.3 }, "<")
        .to(slides[i], { autoAlpha: 1, duration: 0.2 }, "<")
        .to(slides[i - 1], { autoAlpha: 0, duration: 0.2 }, "<");
    });

    tl.to(
      fill,
      {
        scaleY: 1,
        transformOrigin: "top left",
        ease: "none",
        duration: tl.duration(),
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, [reduce]);

  return (
    <div ref={rootRef} className="relative">
      <div className="flex min-h-[100dvh] items-center">
        <div className="grid w-full gap-10 md:grid-cols-2 md:gap-12">
          <div className="relative pl-6 md:pl-8">
            <span
              className="eq-fill absolute left-0 top-3 bottom-3 w-0.5 origin-top bg-sage"
              aria-hidden="true"
            />
            <p className="font-hand text-2xl leading-none text-sage md:text-3xl">
              {label}
            </p>
            <span className="mt-3 block" aria-hidden="true">
              <Squiggle className="h-2 w-40 text-sage/40" />
            </span>
            <ul className="mt-8 flex flex-col">
              {kit.map((item, i) => (
                <li
                  key={item.title}
                  className="eq-row border-t border-cream/10 py-5 first:border-t-0 md:py-6"
                >
                  <div className="flex items-baseline gap-4 md:gap-5">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-sage">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-2xl leading-tight text-cream md:text-4xl">
                        {item.title}
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-mist md:mt-2">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-mist md:text-base">
                        {item.note}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden min-h-[60dvh] md:block" aria-hidden="true">
            {kit.map((item, i) => {
              const Icon = KIT_ICONS[i % KIT_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="eq-slide absolute inset-0 flex items-center justify-center opacity-0"
                >
                  <div className="relative flex flex-col items-center gap-8 text-sage">
                    <span className="relative flex h-44 w-44 items-center justify-center">
                      <RoughRing className="absolute inset-0 h-full w-full" />
                      <Icon size={72} weight="regular" className="relative" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-mist">
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}