"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/data";

/**
 * One navigation, two forms. At the top of the page it is the full-width bar; once the hero
 * (section 1) has scrolled away the bar lifts off and the floating pill drops down from the top
 * of the screen to its resting place at the bottom.
 */
export function SiteNav() {
  const pathname = usePathname();
  const [docked, setDocked] = useState(false); // true = show the pill

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero");
      setDocked(
        hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.35 : window.scrollY > 160,
      );
    };
    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Full-width bar */}
      <header
        inert={docked}
        className={`fixed inset-x-0 top-0 z-40 h-16 border-b border-[#8c8c8c] bg-[#d1d1d1b8] backdrop-blur-[8px] transition-all duration-500 ease-out ${
          docked ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 md:pr-[124px] md:pl-[112px]">
          <Link href="/" className="text-[17px] font-bold whitespace-nowrap text-ink">
            Dua Saeed
          </Link>
          <nav aria-label="Primary" className="flex gap-4 text-[13px] font-medium md:gap-8 md:text-[14px]">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`${item.href === "/" ? "hidden md:block" : ""} ${
                  isActive(item.href) ? "text-ink" : "text-muted hover:text-ink"
                } transition-colors`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Floating pill: starts up at the top of the screen, then settles at the bottom */}
      <nav
        aria-label="Quick navigation"
        inert={!docked}
        className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#ffffff4d] bg-[#ffffff33] p-2 shadow-[0_4px_30px_#0000001a] backdrop-blur-[8px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:bottom-8 ${
          docked
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-[calc(100dvh-6.5rem)] opacity-0"
        }`}
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`rounded-full px-3 py-[9px] text-[13px] font-medium whitespace-nowrap transition-colors md:px-5 md:py-[11px] md:text-[15px] ${
              isActive(item.href) ? "bg-ink text-white" : "text-ink hover:bg-[#ffffff59]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
