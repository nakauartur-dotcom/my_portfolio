"use client";

import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const KIT_ART = [
  "/media/icons/camera.webp",
  "/media/icons/lens.webp",
  "/media/icons/gimbal.webp",
  "/media/icons/light.webp",
  "/media/icons/mic.webp",
];

// nudge the artwork up from the geometric row centre: the drawings carry their
// visual weight at the bottom, and at the last row the icon used to hang below
// the end of the sage rule
const ICON_RAISE = 34;

export function EquipmentShowcase({
  kit,
}: {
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

    let centers: number[] = [];
    let active = -1;
    const measure = () => {
      centers = rows.map(
        (r) =>
          r.getBoundingClientRect().top + window.scrollY + r.offsetHeight / 2
      );
      slides.forEach((s, i) => {
        const top = rows[i].offsetTop + rows[i].offsetHeight / 2;
        gsap.set(s, { top, yPercent: -50, y: -ICON_RAISE });
      });
      if (active >= 0) fillTo(active);
    };

    // the sage rule must always cover the row it points at, otherwise the
    // artwork hangs below the end of the line
    const fillTo = (i: number) => {
      const host = fill?.parentElement;
      if (!fill || !host || !host.clientHeight) return;
      const ratio = (rows[i].offsetTop + rows[i].offsetHeight + 6) / host.clientHeight;
      gsap.to(fill, {
        scaleY: Math.min(1, Math.max(ratio, 1 / rows.length)),
        duration: 0.45,
        ease: "power2.out",
        overwrite: true,
      });
    };

    if (reduce) {
      measure();
      gsap.set(slides, { autoAlpha: 0 });
      if (slides[0]) gsap.set(slides[0], { autoAlpha: 1 });
      gsap.set(fill, { scaleY: 1 });
      return;
    }

    gsap.set(rows, { autoAlpha: 0.3 });
    gsap.set(slides, { autoAlpha: 0 });
    gsap.set(fill, { scaleY: 1 / rows.length, transformOrigin: "top left" });

    const activate = (i: number) => {
      if (i === active) return;
      if (active >= 0) {
        gsap.to(rows[active], { autoAlpha: 0.3, duration: 0.25, overwrite: true });
        if (slides[active])
          gsap.to(slides[active], { autoAlpha: 0, duration: 0.25, overwrite: true });
      }
      gsap.to(rows[i], { autoAlpha: 1, duration: 0.25, overwrite: true });
      if (slides[i])
        gsap.to(slides[i], { autoAlpha: 1, duration: 0.25, overwrite: true });
      fillTo(i);
      active = i;
    };

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top 55%",
      end: "bottom 55%",
      onRefresh: measure,
      onUpdate: () => {
        const focus = window.scrollY + window.innerHeight * 0.55;
        let best = 0;
        let bestD = Infinity;
        centers.forEach((c, i) => {
          const d = Math.abs(c - focus);
          if (d < bestD) {
            bestD = d;
            best = i;
          }
        });
        activate(best);
      },
    });

    measure();

    return () => {
      st.kill();
      gsap.killTweensOf([rows, slides]);
    };
  }, [reduce]);

  return (
    <div ref={rootRef} className="relative">
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter id="eq-tint-sage" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.651 0 0 0 0 0.733 0 0 0 0 0.596 0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      <div className="flex min-h-[70dvh] items-center">
        <div className="grid w-full gap-10 md:grid-cols-2 md:gap-12">
          <div className="relative pl-6 md:pl-8">
            <span
              className="eq-fill absolute left-0 top-3 bottom-3 w-0.5 origin-top bg-sage"
              aria-hidden="true"
            />
            <ul className="mt-4 flex flex-col">
              {kit.map((item, i) => (
                <li
                  key={item.title}
                  className="eq-row border-t border-cream/10 py-5 transition-colors duration-300 hover:bg-cream/5 first:border-t-0 md:py-6"
                >
                  <div className="flex items-center gap-4 md:gap-5">
                    <div className="flex min-w-0 flex-1 items-baseline gap-4 md:gap-5">
                      <span className="font-sans text-[11px] tracking-[0.2em] text-sage">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-serif text-2xl leading-tight text-cream md:text-4xl">
                          {item.title}
                        </p>
                        <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.22em] text-mist md:mt-2">
                          {item.value}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-mist md:text-base">
                          {item.note}
                        </p>
                      </div>
                    </div>
                    <span className="relative h-14 w-14 shrink-0 md:hidden">
                      <Image
                        src={KIT_ART[i % KIT_ART.length]}
                        alt=""
                        fill
                        unoptimized
                        sizes="56px"
                        style={{ filter: "url(#eq-tint-sage)" }}
                        className="object-contain"
                      />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden md:block" aria-hidden="true">
            {kit.map((item, i) => {
              const art = KIT_ART[i % KIT_ART.length];
              return (
                <div
                  key={item.title}
                  className="eq-slide absolute inset-x-0 flex justify-center opacity-0"
                  style={{ top: `${((i + 0.5) / kit.length) * 100}%` }}
                >
                  <span className="relative block h-40 w-40">
                    <Image
                      src={art}
                      alt=""
                      fill
                      unoptimized
                      sizes="160px"
                      style={{ filter: "url(#eq-tint-sage)" }}
                      className="object-contain"
                    />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}