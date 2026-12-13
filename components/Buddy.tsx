"use client";

import { useEffect, useState } from "react";
import { PixelDua } from "@/components/PixelDua";

const SECTIONS = ["hero", "resume", "projects", "achievements"];
const HEIGHT = 68;

/**
 * The little pixel character that travels down the page. She waits in the bottom-right
 * corner of the hero, stands on the hovered row inside the education card, and walks
 * from project card to project card. Elements she can visit carry a `data-buddy` attribute.
 */
export function Buddy() {
  const [spot, setSpot] = useState<{ x: number; y: number; on: string } | null>(null);

  useEffect(() => {
    let hovered: Element | null = null;
    let frame = 0;

    function place() {
      const height = window.innerHeight;
      const edge = document.documentElement.clientWidth - 70;
      let id = SECTIONS[0];
      for (const s of SECTIONS) {
        const el = document.getElementById(s);
        if (el && el.getBoundingClientRect().top < height * 0.5) id = s;
      }
      const section = document.getElementById(id);
      if (!section) return;

      let x = edge;
      let y = Math.min(section.getBoundingClientRect().bottom, height) - HEIGHT - 24;
      let on = id;

      if (id !== "hero") {
        // the hovered row if it is still on screen, otherwise the first one that is
        const stops = Array.from(section.querySelectorAll("[data-buddy]"));
        const visible = (el: Element) => {
          const r = el.getBoundingClientRect();
          return r.bottom > 110 && r.top < height - 40;
        };
        const target = hovered && section.contains(hovered) && visible(hovered) ? hovered : stops.find(visible);
        if (target) {
          const box = target.getBoundingClientRect();
          on = `${id}:${stops.indexOf(target)}`;
          if (id === "projects") {
            // at the end of the project's name row, inside its card
            x = box.right - 52;
            y = box.bottom - HEIGHT;
          } else if (id === "resume") {
            // inside the card, standing on the row's divider line
            x = box.right - 64;
            y = box.bottom - HEIGHT;
          } else {
            y = box.top + Math.min(box.height, 90) / 2 - HEIGHT / 2;
          }
        }
      }
      setSpot({ x, y: Math.max(72, Math.min(y, height - HEIGHT - 12)), on });
    }

    // wait a frame so React has already updated the selected cell
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };
    const visit = (e: Event) => {
      const at = e.target as Element;
      // anywhere on a project card counts as that card
      const target = at.closest?.("article")?.querySelector("[data-buddy]") ?? at.closest?.("[data-buddy]");
      if (target) hovered = target;
      update();
    };

    update();
    const events = ["pointerover", "focusin", "click"] as const;
    events.forEach((name) => document.addEventListener(name, visit));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => document.removeEventListener(name, visit));
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!spot) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-30 hidden transition-transform duration-500 ease-out lg:block"
      style={{ transform: `translate(${spot.x}px, ${spot.y}px)` }}
    >
      <div key={spot.on} className="hop">
        <PixelDua className="bob" />
      </div>
    </div>
  );
}
