"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

function reduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function springyIn(el: HTMLElement, target = 1.08) {
  if (reduced()) return;
  gsap.killTweensOf(el);
  gsap.to(el, { scale: target, duration: 1.1, ease: "elastic.out(1.2, 0.35)" });
}

export function springyOut(el: HTMLElement, target = 1) {
  if (reduced()) return;
  gsap.killTweensOf(el);
  gsap.to(el, { scale: target, duration: 0.45, ease: "power2.out" });
}

export function springySlide(el: HTMLElement, to = 10) {
  if (reduced()) return;
  gsap.killTweensOf(el);
  gsap.to(el, { x: to, duration: 0.8, ease: "elastic.out(1.2, 0.35)" });
}

export function springySlideOut(el: HTMLElement) {
  if (reduced()) return;
  gsap.killTweensOf(el);
  gsap.to(el, { x: 0, duration: 0.4, ease: "power2.out" });
}

export function useSpringy<T extends HTMLElement = HTMLElement>(
  scale = 1.08,
  exitScale = 1
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onEnter = () => springyIn(el, scale);
    const onLeave = () => springyOut(el, exitScale);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      gsap.killTweensOf(el);
    };
  }, [scale, exitScale]);

  return ref;
}
