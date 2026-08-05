import type { ReactNode } from "react";
import { Squiggle } from "@/components/doodles";

export function SectionHeading({
  index,
  label,
  title,
  note,
  sub,
}: {
  index: string;
  label: string;
  title: ReactNode;
  note?: string;
  sub?: string;
}) {
  return (
    <div className="relative border-t border-cream/15 pt-4 md:pt-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="relative">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-sage">
            <span>{index}</span>
            <span className="inline-block h-px w-10 bg-sage/60" aria-hidden="true" />
            <span>{label}</span>
          </p>
          <h2 className="relative mt-3 font-serif text-4xl leading-[1.08] tracking-tight text-cream md:mt-5 md:text-6xl">
            {title}
            <span className="pointer-events-none absolute -bottom-2.5 left-0 w-36 text-sage md:w-52" aria-hidden="true">
              <Squiggle className="h-2.5 w-full" />
            </span>
          </h2>
        </div>
        <div className="flex max-w-[46ch] flex-col items-start gap-3 pb-2">
          {sub && <p className="text-base leading-relaxed text-mist md:text-right">{sub}</p>}
          {note && (
            <p className="font-hand text-2xl leading-none text-sage md:self-end">{note}</p>
          )}
        </div>
      </div>
    </div>
  );
}
