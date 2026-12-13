"use client";

import { useEffect, useState } from "react";

const STAGES = [
  { id: "hero", label: "me" },
  { id: "resume", label: "education" },
  { id: "projects", label: "work" },
  { id: "achievements", label: "wins" },
];

/** Uses the left margin on wide screens to show your place on the page. */
export function SideRails() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      STAGES.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) current = i;
      });
      setStage(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav aria-label="Page sections" className="fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 min-[1200px]:block">
        <ol className="flex flex-col items-center">
          {STAGES.map((s, i) => (
            <li key={s.id} className="flex flex-col items-center">
              {i > 0 && <span className={`h-12 w-[2px] transition-colors duration-500 ${i <= stage ? "bg-green" : "bg-rule"}`} />}
              <a href={`#${s.id}`} className="group flex flex-col items-center gap-1">
                <span
                  className={`flex size-9 items-center justify-center border font-mono text-[12px] font-bold transition-colors ${
                    i <= stage ? "border-green bg-green text-white" : "border-rule bg-white text-muted group-hover:border-green"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`font-mono text-[10px] ${i === stage ? "font-bold text-green" : "text-muted"}`}>{s.label}</span>
              </a>
            </li>
          ))}
        </ol>
    </nav>
  );
}
