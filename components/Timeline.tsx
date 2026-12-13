"use client";

import { useState } from "react";
import { TIMELINE } from "@/lib/data";

/** Experience & education list. Hover highlights a row; click (or Enter) opens its details. */
export function Timeline() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="w-full overflow-hidden">
      {TIMELINE.map((item, i) => {
        const isOpen = open === i;
        return (
          <li
            key={item.title}
            data-buddy
            className="border-b border-rule transition-colors first:border-t-0 hover:bg-[#ffffff59]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full cursor-pointer items-stretch gap-3 px-2 py-4 text-left md:gap-6 md:px-6"
            >
              <span className="w-[76px] shrink-0 font-mono text-[13px] leading-[18px] text-muted md:w-[150px]">
                {item.date}
              </span>
              <span className="relative -my-4 w-5 shrink-0 self-stretch overflow-hidden" aria-hidden>
                <span className="absolute top-0 bottom-0 left-[9px] w-[2px] bg-rule" />
                <span
                  className={`absolute top-[21px] left-1 size-3 rounded-full transition-colors ${
                    isOpen ? "bg-green" : "bg-ink group-hover:bg-green"
                  }`}
                />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <span className="text-[18px] leading-[24px] font-bold text-ink">{item.title}</span>
                <span className="text-[14px] text-muted">{item.subtitle}</span>
                {isOpen && (
                  <span className="mt-3 flex flex-col gap-1 font-mono text-[13px] leading-[22px] text-ink">
                    {item.open.lines.map((line, k) => (
                      <span key={line} className="flex gap-3">
                        <span aria-hidden className="shrink-0 text-green">
                          {k === item.open.lines.length - 1 ? "`--" : "|--"}
                        </span>
                        {line}
                      </span>
                    ))}
                  </span>
                )}
              </span>
            </button>
            {isOpen && item.open.links && (
              <p className="flex flex-col items-start gap-1 pb-4 pl-[120px] md:pl-[242px]">
                {item.open.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[13px] text-green underline"
                  >
                    {l.label}
                  </a>
                ))}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
