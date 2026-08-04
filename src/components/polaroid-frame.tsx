import type { SVGProps } from "react";

const WOB = "pf-wobble";

export function PolaroidFrame(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 320 408"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <filter id={WOB} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.02"
            numOctaves="2"
            seed="11"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="4.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
      <g filter={`url(#${WOB})`} stroke="currentColor" strokeLinejoin="round">
        <rect
          x="9"
          y="9"
          width="302"
          height="390"
          rx="13"
          strokeWidth="2.5"
          strokeOpacity="0.9"
        />
        <rect
          x="16"
          y="16"
          width="288"
          height="376"
          rx="10"
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
      </g>
    </svg>
  );
}