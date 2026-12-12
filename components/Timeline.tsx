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
          <li key={item.title} className="border-b border-rule first:border-t-0">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full cursor-pointer items-stretch gap-3 rounded-xl px-2 py-4 text-left transition-colors hover:bg-[#ffffff59] md:gap-6 md:px-6"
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
                  <span className="mt-3 flex flex-col gap-2">
                    <span className="font-mono text-[12px] text-green">{item.open.heading}</span>
                    {item.open.bullets.map((b) => (
                      <span key={b} className="text-[15px] leading-[22px] text-ink">
                        •&nbsp; {b}
                      </span>
                    ))}
                    {item.open.chips && (
                      <span className="mt-1 flex flex-wrap gap-2">
                        {item.open.chips.map((c) => (
                          <span
                            key={c}
                            className="rounded-full border border-[#8c8c8c] bg-[#ffffff59] px-3 py-1 font-mono text-[12px] text-ink"
                          >
                            {c}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
