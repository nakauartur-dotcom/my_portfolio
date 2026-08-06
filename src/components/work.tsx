"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Play, X } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { SectionHeading } from "@/components/section-heading";
import { StampBadge } from "@/components/doodles";
import { useSpringy } from "@/components/springy";
import { startLenis, stopLenis } from "@/lib/scroll";
import type { WorkItemData } from "@/i18n/translations";

type WorkItem = WorkItemData;

function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: WorkItem[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const { t } = useLanguage();
  const item = items[index];
  const prevRef = useSpringy<HTMLButtonElement>(1.07);
  const nextRef = useSpringy<HTMLButtonElement>(1.07);

  const go = useCallback(
    (dir: 1 | -1) => {
      onNavigate((index + dir + items.length) % items.length);
    },
    [index, items.length, onNavigate]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    stopLenis();
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      startLenis();
    };
  }, []);

  const dragRef = useRef<{ x: number; y: number; id: number } | null>(null);

  const onDragStart = (e: React.PointerEvent) => {
    const video = e.currentTarget.querySelector("video");
    if (video && e.target === video) {
      const r = video.getBoundingClientRect();
      if (e.clientY > r.bottom - 48) return;
    }
    dragRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onDragEnd = (e: React.PointerEvent) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const lightbox = (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-70 flex flex-col bg-night/97 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 py-4 md:px-8 md:py-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-mist">
          {item.title}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 text-sm text-mist transition-colors hover:text-cream"
          aria-label={t.lightbox.close}
        >
          <X size={18} weight="regular" />
          <span className="hidden md:inline">ESC</span>
        </button>
      </div>

      <div
        className="flex flex-1 items-center justify-center px-5 md:px-8"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onDragStart}
        onPointerUp={onDragEnd}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-5xl">
          <div className="relative flex items-center justify-center bg-ember">
            <video
              key={item.video}
              src={item.video}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[70dvh] w-auto max-w-full bg-black object-contain"
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-serif text-2xl text-cream md:text-3xl">{item.title}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
                {item.category} · {item.duration}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                ref={prevRef}
                onClick={() => go(-1)}
                className="flex items-center gap-2 border border-cream/20 px-4 py-2.5 text-sm text-cream transition-colors hover:border-cream/50"
                aria-label={t.lightbox.prev}
              >
                <ArrowLeft size={16} />
                <span className="hidden sm:inline">{t.lightbox.prev}</span>
              </button>
              <button
                type="button"
                ref={nextRef}
                onClick={() => go(1)}
                className="flex items-center gap-2 border border-cream/20 px-4 py-2.5 text-sm text-cream transition-colors hover:border-cream/50"
                aria-label={t.lightbox.next}
              >
                <span className="hidden sm:inline">{t.lightbox.next}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return createPortal(lightbox, document.body);
}

const FLOAT = [-0.9, 0.7, -0.4, 1.1, -0.7, 0.5, -0.2];

function FilmFrame({
  item,
  index,
  onOpen,
}: {
  item: WorkItem;
  index: number;
  onOpen: (index: number) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "220px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`${item.title}, ${item.category}`}
      className="group relative shrink-0 overflow-hidden bg-ember text-left transition-transform duration-500 ease-out hover:z-30 group-hover:scale-[1.05] hover:shadow-[0_44px_100px_rgba(0,0,0,0.6)]"
      style={{ rotate: `${FLOAT[index % FLOAT.length]}deg` }}
    >
      <div
        ref={wrapRef}
        className="relative aspect-[9/16] h-[56dvh] max-h-[500px] overflow-hidden"
      >
        <Image
          src={item.poster}
          alt={item.title}
          fill
          unoptimized
          draggable={false}
          sizes="(max-width: 1024px) 40vw, 280px"
          className="object-cover"
        />
        <video
          ref={videoRef}
          src={item.video}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center border border-cream/30 bg-night/40 text-cream backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-sage group-hover:bg-sage group-hover:text-night">
            <Play size={18} weight="fill" className="ml-0.5" />
          </span>
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-3 overflow-hidden border-t border-mist/15 bg-night/85 px-3 py-2">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
          <span className="shrink-0 text-sage">{String(index + 1).padStart(2, "0")}</span>
          <span className="truncate">{item.title}</span>
        </span>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-mist/70">
          {item.category} · {item.duration}
        </span>
      </div>
    </button>
  );
}

function FilmStrip({
  items,
  onOpen,
}: {
  items: WorkItem[];
  onOpen: (index: number) => void;
}) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const idxRef = useRef(0);
  const dragRef = useRef<{
    x: number;
    y: number;
    id: number;
    startTrackX: number;
    startIdx: number;
    step: number;
  } | null>(null);
  const suppressUntilRef = useRef(0);
  const lastWheelRef = useRef(0);

  const getOverflow = useCallback(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return 0;
    return Math.max(0, track.scrollWidth - root.clientWidth);
  }, []);

  const setTrackX = useCallback(
    (x: number) => {
      const track = trackRef.current;
      if (!track) return;
      const overflow = getOverflow();
      gsap.set(track, { x: Math.max(-overflow, Math.min(0, x)) });
    },
    [getOverflow]
  );

  const getFrameStep = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 1;
    const frames = track.querySelectorAll("button") as unknown as HTMLElement[];
    return ((frames[1]?.offsetLeft ?? 0) - (frames[0]?.offsetLeft ?? 0)) || 1;
  }, []);

  const goToIndex = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const maxIndex = items.length;
      const clamped = Math.max(0, Math.min(maxIndex, i));
      const frames = track.querySelectorAll("button") as unknown as HTMLElement[];
      const overflow = getOverflow();
      const pad0 = frames[0]?.offsetLeft ?? 0;
      const targetX =
        clamped < maxIndex && frames[clamped]
          ? -Math.min(Math.max(0, frames[clamped].offsetLeft - pad0), overflow)
          : -overflow;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) gsap.set(track, { x: targetX });
      else gsap.to(track, { x: targetX, duration: 0.7, ease: "power2.out" });
      idxRef.current = clamped;
      if (counterRef.current) {
        counterRef.current.textContent = `${String(Math.min(clamped, maxIndex - 1) + 1).padStart(
          2,
          "0"
        )} / ${String(maxIndex).padStart(2, "0")}`;
      }
    },
    [items.length, getOverflow]
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const onResize = () => {
      const frames = track.querySelectorAll("button") as unknown as HTMLElement[];
      const overflow = Math.max(0, track.scrollWidth - root.clientWidth);
      const pad0 = frames[0]?.offsetLeft ?? 0;
      const targetX =
        idxRef.current < items.length && frames[idxRef.current]
          ? -Math.min(Math.max(0, frames[idxRef.current].offsetLeft - pad0), overflow)
          : -overflow;
      gsap.set(track, { x: targetX });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [items.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < 30 || Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2)
        return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelRef.current < 800) return;
      lastWheelRef.current = now;
      goToIndex(idxRef.current + (e.deltaX > 0 ? 1 : -1));
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [goToIndex]);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    let startX = 0;
    let startY = 0;
    let startTrackX = 0;
    let startIdx = 0;
    let step = 1;
    let swiping = false;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      startX = t.clientX;
      startY = t.clientY;
      swiping = false;
      gsap.killTweensOf(track);
      startTrackX = (gsap.getProperty(track, "x") as number) || 0;
      startIdx = idxRef.current;
      step = getFrameStep();
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (!swiping && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swiping = true;
      }
      if (swiping) {
        e.preventDefault();
        setTrackX(startTrackX + dx);
      }
    };
    const onTouchEnd = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      if (!t || !swiping) return;
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        suppressUntilRef.current = performance.now() + 500;
        let target = Math.round(startIdx - dx / step);
        target = dx < 0 ? Math.max(target, startIdx + 1) : Math.min(target, startIdx - 1);
        goToIndex(target);
      } else {
        goToIndex(startIdx);
      }
    };
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    root.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      root.removeEventListener("touchend", onTouchEnd);
    };
  }, [goToIndex, getFrameStep, setTrackX]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const track = trackRef.current;
    if (!track) return;
    gsap.killTweensOf(track);
    e.currentTarget.classList.add("is-dragging");
    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      startTrackX: (gsap.getProperty(track, "x") as number) || 0,
      startIdx: idxRef.current,
      step: getFrameStep(),
    };
  };

  const finishDrag = useCallback((x: number, y: number) => {
    const drag = dragRef.current;
    dragRef.current = null;
    rootRef.current?.classList.remove("is-dragging");
    if (!drag) return;
    const dx = x - drag.x;
    const dy = y - drag.y;
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.5) {
      goToIndex(drag.startIdx);
      return;
    }
    if (Math.abs(dx) > 56) suppressUntilRef.current = performance.now() + 500;
    let target = Math.round(drag.startIdx - dx / drag.step);
    if (Math.abs(dx) > 56) {
      target = dx < 0 ? Math.max(target, drag.startIdx + 1) : Math.min(target, drag.startIdx - 1);
    }
    goToIndex(target);
  }, [goToIndex]);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    setTrackX(drag.startTrackX + (e.clientX - drag.x));
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    finishDrag(e.clientX, e.clientY);
  };

  useEffect(() => {
    const onWinUp = (e: PointerEvent) => {
      if (!dragRef.current) return;
      finishDrag(e.clientX, e.clientY);
    };
    const onWinCancel = () => {
      if (!dragRef.current) return;
      dragRef.current = null;
      rootRef.current?.classList.remove("is-dragging");
      goToIndex(idxRef.current);
    };
    window.addEventListener("pointerup", onWinUp);
    window.addEventListener("pointercancel", onWinCancel);
    return () => {
      window.removeEventListener("pointerup", onWinUp);
      window.removeEventListener("pointercancel", onWinCancel);
    };
  }, [finishDrag, goToIndex]);

  const onClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (performance.now() < suppressUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative flex h-[100dvh] select-none items-center overflow-hidden"
      style={{ touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        dragRef.current = null;
        rootRef.current?.classList.remove("is-dragging");
      }}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={onClickCapture}
    >
      <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mist/70 md:left-8">
        <span ref={counterRef}>01 / {String(items.length).padStart(2, "0")}</span>
        <span className="h-px w-6 bg-mist/40" aria-hidden="true" />
        <span>{t.work.reels}</span>
      </div>

      <div className="pointer-events-none absolute right-6 top-5 z-20 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-mist/70 md:right-10">
        <span>{t.work.label}</span>
        <ArrowRight size={14} />
      </div>

      <div ref={trackRef} className="flex h-full items-center">
        <div className="film-base relative flex h-[76dvh] shrink-0 items-center gap-10 overflow-hidden pl-12 pr-10">
          <div className="film-holes absolute left-0 right-0 top-3.5" aria-hidden="true" />
          <div className="film-holes absolute bottom-3.5 left-0 right-0" aria-hidden="true" />
          {items.map((item, i) => (
            <FilmFrame key={item.title} item={item} index={i} onOpen={onOpen} />
          ))}
        </div>

        <div
          className="film-base relative -ml-3 flex h-[76dvh] w-[38vw] shrink-0 flex-col items-center justify-center gap-7 overflow-hidden px-8"
        >
          <div className="film-holes absolute left-0 right-0 top-3.5" />
          <div className="film-holes absolute bottom-3.5 left-0 right-0" />
          <StampBadge text={t.work.stamp} className="h-28 w-28 text-sage md:h-32 md:w-32" />
          <span className="font-hand text-3xl leading-none text-cream md:text-4xl">
            {t.work.endNote}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const { t } = useLanguage();
  const [active, setActive] = useState<number | null>(null);
  const items = t.work.items;

  return (
    <section id="work" className="relative">
      <div className="mx-auto max-w-[1400px] px-5 pt-24 md:px-8 md:pt-36">
        <SectionHeading
          index="02"
          label={t.work.label}
          title={t.work.title}
          sub={t.work.sub}
          note="press play"
        />
      </div>

      <FilmStrip items={items} onOpen={setActive} />

      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-20">
        <p className="border-t border-cream/15 pt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-mist/40">
          {t.work.label} · 35mm
        </p>
      </div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox
            items={items}
            index={active}
            onClose={() => setActive(null)}
            onNavigate={setActive}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
