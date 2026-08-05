"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarBlank, CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import { springyIn, springyOut } from "@/components/springy";
import type { Language } from "@/i18n/translations";

type CalendarText = {
  months: string[];
  weekdays: string[];
  prev: string;
  next: string;
  today: string;
  clear: string;
};

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  lang: Language;
  text: CalendarText;
  placeholder: string;
  error?: boolean;
};

function toIso(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

export function DatePicker({ id, value, onChange, lang, text, placeholder, error }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selected = value ? new Date(value + "T00:00:00") : null;
  const [view, setView] = useState(() => {
    const base = selected ?? today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const toggle = () => {
    if (!open) {
      const base = value ? new Date(value + "T00:00:00") : new Date();
      setView(new Date(base.getFullYear(), base.getMonth(), 1));
    }
    setOpen(!open);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const firstWeekday = (view.getDay() + 6) % 7;
  const daysInMonth = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  const atCurrentMonth =
    view.getFullYear() === today.getFullYear() && view.getMonth() === today.getMonth();

  const pick = (day: number) => {
    const d = new Date(view.getFullYear(), view.getMonth(), day);
    if (d < today) return;
    onChange(toIso(d));
    setOpen(false);
  };

  const display = selected
    ? selected.toLocaleDateString(lang === "pl" ? "pl-PL" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : placeholder;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        onClick={toggle}
        className={`flex w-full items-center justify-between gap-3 border-b bg-transparent py-3 transition-colors focus:outline-none ${
          error ? "border-sage" : "border-cream/15 focus:border-sage"
        } ${selected ? "text-cream" : "text-mist/60"}`}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className="truncate">{display}</span>
        <CalendarBlank size={18} className="shrink-0 text-mist" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="absolute left-0 right-0 top-full z-30 mt-2 w-full min-w-[280px] border border-cream/15 bg-night p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:w-[320px]"
            role="dialog"
            aria-label={placeholder}
          >
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
                disabled={atCurrentMonth}
                onMouseEnter={(e) => springyIn(e.currentTarget, 1.15)}
                onMouseLeave={(e) => springyOut(e.currentTarget)}
                className="flex h-8 w-8 items-center justify-center text-mist transition-colors hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:text-mist"
                aria-label={text.prev}
              >
                <CaretLeft size={16} />
              </button>
              <p className="font-serif text-base text-cream">
                {text.months[view.getMonth()]} {view.getFullYear()}
              </p>
              <button
                type="button"
                onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
                onMouseEnter={(e) => springyIn(e.currentTarget, 1.15)}
                onMouseLeave={(e) => springyOut(e.currentTarget)}
                className="flex h-8 w-8 items-center justify-center text-mist transition-colors hover:text-cream"
                aria-label={text.next}
              >
                <CaretRight size={16} />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1">
              {text.weekdays.map((w) => (
                <span
                  key={w}
                  className="flex h-7 items-center justify-center font-mono text-[10px] uppercase tracking-[0.18em] text-mist/70"
                >
                  {w}
                </span>
              ))}
              {cells.map((day, i) => {
                if (day === null) return <span key={`e-${i}`} aria-hidden="true" />;
                const d = new Date(view.getFullYear(), view.getMonth(), day);
                const iso = toIso(d);
                const isSelected = iso === value;
                const isToday = iso === toIso(today);
                const isPast = d < today;
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={isPast}
                    onClick={() => pick(day)}
                    onMouseEnter={(e) => !isPast && springyIn(e.currentTarget, 1.18)}
                    onMouseLeave={(e) => !isPast && springyOut(e.currentTarget)}
                    className={`flex h-9 w-full items-center justify-center font-mono text-xs transition-colors ${
                      isSelected
                        ? "bg-sage text-night"
                        : isPast
                        ? "cursor-not-allowed text-mist/25"
                        : isToday
                        ? "text-sage"
                        : "text-cream hover:bg-cream/10"
                    }`}
                    aria-label={`${text.months[view.getMonth()]} ${day}`}
                    aria-pressed={isSelected}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-cream/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="flex items-center gap-1.5 text-sm text-mist transition-colors hover:text-cream"
              >
                <X size={13} />
                {text.clear}
              </button>
              <button
                type="button"
                onClick={() => onChange(toIso(today))}
                className="text-sm text-sage transition-colors hover:text-cream"
              >
                {text.today}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
