"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { springySlide, springySlideOut } from "@/components/springy";

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  error?: boolean;
};

export function SelectField({ id, value, onChange, options, placeholder, error }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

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

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between gap-3 border-b bg-transparent py-3 transition-colors focus:outline-none ${
          error ? "border-sage" : "border-cream/15 focus:border-sage"
        } ${value ? "text-cream" : "text-mist/60"}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{value || placeholder}</span>
        <CaretDown
          size={16}
          className={`shrink-0 text-mist transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="absolute left-0 right-0 top-full z-30 mt-2 border border-cream/15 bg-night py-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          >
            {options.map((opt) => {
              const isSelected = value === opt;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    onMouseEnter={(e) => springySlide(e.currentTarget, 10)}
                    onMouseLeave={(e) => springySlideOut(e.currentTarget)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-sm text-mist transition-colors hover:bg-cream/5 hover:text-cream"
                  >
                    <span className={isSelected ? "text-sage" : ""}>{opt}</span>
                    {isSelected && <Check size={14} weight="bold" className="text-sage" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
