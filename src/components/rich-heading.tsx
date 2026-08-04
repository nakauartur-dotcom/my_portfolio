import { Fragment } from "react";
import type { RichText } from "@/i18n/translations";

export function RichHeading({
  segments,
  className,
  as = "h2",
}: {
  segments: RichText;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span";
}) {
  const Tag = as;
  return (
    <Tag className={className}>
      {segments.map((s, i) => {
        const next = segments[i + 1];
        const needsSpace =
          next && !/^\s/.test(next.text) && !/\s$/.test(s.text);
        return (
          <Fragment key={i}>
            {s.italic ? (
              <em className="italic">{s.text}</em>
            ) : (
              <span>{s.text}</span>
            )}
            {needsSpace ? (s.italic ? "\u00A0" : " ") : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
