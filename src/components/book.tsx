"use client";

import { useState } from "react";
import { At, InstagramLogo, MapPin, Clock } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { RichHeading } from "@/components/rich-heading";
import { SectionHeading } from "@/components/section-heading";
import { DatePicker } from "@/components/date-picker";
import { SelectField } from "@/components/select-field";
import { useSpringy } from "@/components/springy";

type Errors = Partial<Record<"name" | "email" | "type" | "date" | "message", string>>;

const INPUT_CLASS =
  "w-full border-b border-cream/15 bg-transparent py-3 text-cream placeholder:text-mist/60 focus:border-sage focus:outline-none transition-colors";

function validate(name: string, email: string, type: string, date: string, message: string) {
  const errors: Errors = {};
  if (!name.trim()) errors.name = true as unknown as string;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = true as unknown as string;
  if (!type) errors.type = true as unknown as string;
  if (date && Number.isNaN(new Date(date).getTime())) errors.date = true as unknown as string;
  if (message.trim().length < 10) errors.message = true as unknown as string;
  return errors;
}

export function Book() {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", type: "", date: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const submitRef = useSpringy<HTMLButtonElement>(1.05);

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form.name, form.email, form.type, form.date, form.message);
    setErrors(errs);
    if (Object.keys(errs).length > 0 || status === "sending") return;

    setStatus("sending");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`send failed: ${res.status}`);
      setStatus("done");
      return;
    } catch {
      const subject = encodeURIComponent(
        `Booking request · ${form.type}${form.date ? ` · ${form.date}` : ""}`
      );
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nDate: ${form.date || "n/a"}\n\n${form.message}`
      );
      window.location.href = `mailto:${t.book.email}?subject=${subject}&body=${body}`;
      setTimeout(() => setStatus("done"), 600);
    }
  };

  const contact = [
    { icon: At, label: t.book.email, href: `mailto:${t.book.email}` },
    { icon: InstagramLogo, label: t.book.instagram, href: "https://instagram.com/san_ctuaryy" },
    { icon: MapPin, label: t.book.location },
    { icon: Clock, label: t.book.response },
  ];

  return (
    <section id="book" className="border-t border-cream/10 bg-ember">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 py-24 md:grid-cols-12 md:gap-6 md:px-8 md:py-36">
        <div className="md:col-span-5">
          <Reveal>
            <SectionHeading
              index="03"
              label={t.book.label}
              title={
                <RichHeading
                  as="span"
                  segments={t.book.title}
                  className="font-serif text-4xl leading-[1.08] tracking-tight text-cream md:text-6xl"
                />
              }
              sub={t.book.sub}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-12 text-sm text-mist">{t.book.contactLabel}</p>
            <ul className="mt-6 divide-y divide-cream/10 border-y border-cream/10">
              {contact.map((c) => (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="flex items-center gap-4 py-4 text-cream transition-colors hover:text-sage"
                    >
                      <c.icon size={18} className="text-mist" />
                      <span>{c.label}</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-4 py-4 text-cream">
                      <c.icon size={18} className="text-mist" />
                      <span>{c.label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:pl-10 lg:pl-16">
          <Reveal delay={0.06}>
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm text-mist">
                    {t.book.form.name}
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={set("name")}
                    placeholder={t.book.form.namePlaceholder}
                    className={INPUT_CLASS}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && (
                    <p className="text-sm text-sage" role="alert">
                      {t.book.form.errors.name}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm text-mist">
                    {t.book.form.email}
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder={t.book.form.emailPlaceholder}
                    className={INPUT_CLASS}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-sm text-sage" role="alert">
                      {t.book.form.errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="type" className="text-sm text-mist">
                    {t.book.form.type}
                  </label>
                  <SelectField
                    id="type"
                    value={form.type}
                    onChange={(v) => {
                      setForm((f) => ({ ...f, type: v }));
                      setErrors((prev) => ({ ...prev, type: undefined }));
                    }}
                    options={t.book.form.types}
                    placeholder={t.book.form.type}
                    error={!!errors.type}
                  />
                  {errors.type && (
                    <p className="text-sm text-sage" role="alert">
                      {t.book.form.errors.type}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="date" className="text-sm text-mist">
                    {t.book.form.date}
                  </label>
                  <DatePicker
                    id="date"
                    value={form.date}
                    onChange={(v) => {
                      setForm((f) => ({ ...f, date: v }));
                      setErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    lang={lang}
                    text={t.book.form.calendar}
                    placeholder={t.book.form.date}
                    error={!!errors.date}
                  />
                  {errors.date && (
                    <p className="text-sm text-sage" role="alert">
                      {t.book.form.errors.date}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm text-mist">
                  {t.book.form.message}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  placeholder={t.book.form.messagePlaceholder}
                  className={`${INPUT_CLASS} resize-none`}
                  aria-invalid={!!errors.message}
                />
                {errors.message && (
                  <p className="text-sm text-sage" role="alert">
                    {t.book.form.errors.message}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  ref={submitRef}
                  disabled={status === "sending"}
                  className="bg-sage px-8 py-4 text-base font-medium text-night transition-colors hover:bg-cream disabled:opacity-60"
                >
                  {status === "sending" ? t.book.form.sending : t.book.form.submit}
                </button>
                <p className="mt-4 text-sm text-mist">{t.book.form.note}</p>
                {status === "done" && (
                  <p className="mt-4 text-sm text-sage" role="status">
                    {t.book.form.success}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
