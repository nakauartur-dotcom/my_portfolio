import Image from "next/image";
import { Fragment } from "react";
import type { SVGProps } from "react";

function base(props: SVGProps<SVGSVGElement>) {
  return {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 14" aria-hidden="true" {...base(props)}>
      <path
        d="M2 9c18-6 34 6 52 1s34-6 52-1 32 7 50 1 42-7 60-2 28 5 22 3"
        strokeWidth="3"
      />
      <path
        d="M14 12c16-4 30 3 46-1s32-4 48 0 30 3 46-1 34-4 50 0 24 2 34 0"
        strokeWidth="2"
        opacity="0.55"
      />
    </svg>
  );
}

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...base(props)}>
      <path d="M24 4c2 11 7 16 18 20-11 4-16 9-18 20-2-11-7-16-18-20C17 20 22 15 24 4Z" strokeWidth="3" />
    </svg>
  );
}

export function Sunburst(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...base(props)}>
      <circle cx="32" cy="32" r="5" strokeWidth="3" />
      <path d="M32 10v8M32 46v8M10 32h8M46 32h8M16.5 16.5l5.6 5.6M41.9 41.9l5.6 5.6M47.5 16.5l-5.6 5.6M22.1 41.9l-5.6 5.6" strokeWidth="3" />
    </svg>
  );
}

export function DoodleArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 160 90" aria-hidden="true" {...base(props)}>
      <path
        d="M8 16C52 12 96 24 138 50c8 5 12 12 12 16 0 2-3 1-6-1"
        strokeWidth="3"
      />
      <path d="M146 52l6 14-16-2" strokeWidth="3" />
    </svg>
  );
}

export function HandStar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...base(props)}>
      <path
        d="M24 4l6 14 14 6-14 6-6 14-6-14-14-6 14-6Z"
        strokeWidth="3"
      />
      <path d="M24 14l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" strokeWidth="2" opacity="0.5" />
    </svg>
  );
}

export function FilmStrip(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 72 60" aria-hidden="true" {...base(props)}>
      <rect x="8" y="4" width="56" height="52" rx="4" strokeWidth="3" />
      <rect x="16" y="12" width="40" height="36" rx="2" strokeWidth="2" />
      <path d="M8 16h6M8 30h6M8 44h6M58 16h6M58 30h6M58 44h6" strokeWidth="3" />
    </svg>
  );
}

export function DoodlePin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...base(props)}>
      <circle cx="24" cy="11" r="8" strokeWidth="3" />
      <circle cx="24" cy="11" r="2.5" strokeWidth="2" opacity="0.7" />
      <path d="M25 18c-1 7-4 13-8 18" strokeWidth="3" />
      <path d="M14 33l4 4-5 2" strokeWidth="2.5" />
    </svg>
  );
}

export function StampBadge({
  text = "SLOW FRAMES · QUIET CUTS · WARM GRADE ·",
  className,
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className ?? ""}`}>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="h-full w-full animate-[spin-slow_24s_linear_infinite]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <defs>
          <path id="stamp-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text
          className="font-sans text-[11px] uppercase"
          style={{ letterSpacing: "0.32em" }}
          fill="currentColor"
          stroke="none"
        >
          <textPath href="#stamp-circle">
            {text.split("·").map((part, i, arr) => (
              <Fragment key={i}>
                {part}
                {i < arr.length - 1 && <tspan letterSpacing="0.06em"> · </tspan>}
              </Fragment>
            ))}
          </textPath>
        </text>
      </svg>
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Image
          src="/video-camera.png"
          alt=""
          width={44}
          height={44}
          unoptimized
          className="h-11 w-11"
        />
      </span>
    </div>
  );
}
