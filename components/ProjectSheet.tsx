"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { PixelDua } from "@/components/PixelDua";
import { SchemaDiagram } from "@/components/SchemaDiagram";
import { PROJECTS } from "@/lib/data";

const COLS = 12;
const ROWS = 22;
const ROW_H = 28;
const BLOCK_ROWS = 5;
const LETTERS = "ABCDEFGHIJKL".split("");

// Hopscotch positions (column, row, width in cells), in the same order as PROJECTS: bottom to top.
const CELLS = [
  { col: 2, row: 16, w: 4 },
  { col: 1, row: 11, w: 3 },
  { col: 4, row: 11, w: 3 },
  { col: 2, row: 6, w: 4 },
  { col: 1, row: 1, w: 3 },
  { col: 4, row: 1, w: 3 },
];

/** CSS position of column n, measured from the left edge of the sheet (after the row numbers). */
const colX = (n: number) => `calc(36px + (100% - 36px) * ${n / COLS})`;
const colW = (n: number) => `calc((100% - 36px) * ${n / COLS})`;

/** "Selected work" as a live spreadsheet, with the schema as a second sheet tab. */
export function ProjectSheet() {
  const [tab, setTab] = useState<"projects" | "schema">("projects");
  const [active, setActive] = useState<number | null>(null);
  const cell = tab === "projects" && active !== null ? CELLS[active] : null;
  const project = active === null ? null : PROJECTS[active];

  const inCol = (i: number) => cell !== null && i >= cell.col && i < cell.col + cell.w;
  const inRow = (i: number) => cell !== null && i >= cell.row && i < cell.row + BLOCK_ROWS;

  return (
    <div className="overflow-hidden rounded-xl border border-rule bg-white shadow-[0_16px_40px_#0000001f]">
      <div className="flex h-10 items-center gap-2 bg-green px-4">
        <span className="size-[10px] rounded-full bg-white" />
        <span className="size-[10px] rounded-full bg-white/45" />
        <span className="size-[10px] rounded-full bg-white/45" />
        <span className="flex-1 text-center font-mono text-[12px] text-white">dua_portfolio.xlsx</span>
      </div>

      <div className="flex h-9 items-center gap-2 border-b border-rule bg-[#f3f3f3] px-2 font-mono text-[11px] text-ink">
        <span className="w-[68px] shrink-0 rounded-sm border border-rule bg-white px-2 py-[3px]">
          {cell ? `${LETTERS[cell.col]}${cell.row + 1}` : "A1"}
        </span>
        <span className="font-bold text-muted">fx</span>
        <span className="min-w-0 flex-1 truncate rounded-sm border border-rule bg-white px-2 py-[3px]">
          <span key={`${tab}-${active}`} className="type-in inline-block">
            {tab === "schema"
              ? "SELECT * FROM projects JOIN achievements USING (project_id);"
              : project
                ? `=OPEN("${project.title}")`
                : '=HOVER("any project cell")'}
          </span>
        </span>
      </div>

      {tab === "schema" ? (
        <div className="grid-paper p-3 md:p-6">
          <SchemaDiagram onOpenProjects={() => setTab("projects")} />
        </div>
      ) : (
        <>
          <div aria-hidden className="relative hidden h-6 border-b border-[#cfcfcf] bg-[#ececec] lg:block">
            {LETTERS.map((l, i) => (
              <span
                key={l}
                className={`absolute inset-y-0 border-l border-[#cfcfcf] text-center font-mono text-[10px] leading-6 transition-colors ${
                  inCol(i) ? "bg-green font-bold text-white" : "text-muted"
                }`}
                style={{ left: colX(i), width: colW(1) }}
              >
                {l}
              </span>
            ))}
          </div>

          <div className="relative grid grid-cols-2 gap-2 p-3 lg:block lg:h-[616px] lg:p-0">
            {/* gridlines, row numbers and the highlighted row / column bands */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
              {LETTERS.map((l, i) => (
                <span
                  key={l}
                  className={`absolute inset-y-0 border-l border-[#e4e4e4] transition-colors ${inCol(i) ? "bg-[#218c5414]" : ""}`}
                  style={{ left: colX(i), width: colW(1) }}
                />
              ))}
              {Array.from({ length: ROWS }, (_, i) => (
                <span
                  key={i}
                  className={`absolute inset-x-0 h-7 border-b border-[#e4e4e4] transition-colors ${inRow(i) ? "bg-[#218c5414]" : ""}`}
                  style={{ top: i * ROW_H }}
                >
                  <span
                    className={`block h-full w-9 text-center font-mono text-[10px] leading-7 transition-colors ${
                      inRow(i) ? "bg-green font-bold text-white" : "bg-[#ececec] text-muted"
                    }`}
                  >
                    {i + 1}
                  </span>
                </span>
              ))}
            </div>

            {PROJECTS.map((p, i) => {
              const c = CELLS[i];
              const on = active === i;
              return (
                <button
                  key={p.dir}
                  type="button"
                  aria-pressed={on}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  style={{ "--l": colX(c.col), "--t": `${c.row * ROW_H}px`, "--w": colW(c.w) } as CSSProperties}
                  className={`relative flex cursor-cell flex-col items-start justify-between gap-2 border p-3 text-left transition-colors lg:absolute lg:top-(--t) lg:left-(--l) lg:h-[140px] lg:w-(--w) ${
                    on ? "z-10 border-green bg-[#e3f2e9] shadow-[0_0_0_2px_#218c54]" : "border-ink bg-white"
                  }`}
                >
                  <span className="flex h-[60px] w-[88px] items-center justify-center rounded border border-rule bg-[#ececec] font-mono text-[9px] text-muted">
                    picture
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[14px] leading-[18px] font-bold text-ink">{p.title}</span>
                    <span className={`font-mono text-[10px] leading-[14px] ${on ? "text-green" : "text-muted"}`}>
                      {p.stack.slice(0, 2).join(" · ")}
                    </span>
                  </span>
                  <span className={`absolute top-2 right-3 font-mono text-[12px] font-bold ${on ? "text-green" : "text-muted"}`}>
                    {i + 1}
                  </span>
                  {on && <span aria-hidden className="absolute -right-1 -bottom-1 size-2 bg-green ring-2 ring-white" />}
                </button>
              );
            })}

            {cell && (
              <div
                aria-hidden
                className="pointer-events-none absolute z-20 hidden transition-all duration-500 ease-out lg:block"
                style={{ left: `calc(${colX(cell.col + cell.w)} - 76px)`, top: cell.row * ROW_H + 12 }}
              >
                <div key={active} className="hop">
                  <PixelDua className="bob" />
                </div>
              </div>
            )}

            <aside
              aria-live="polite"
              style={{ "--l": colX(7.25), "--w": colW(4.5) } as CSSProperties}
              className={`col-span-2 flex flex-col gap-3 rounded-lg border bg-white p-4 lg:absolute lg:top-7 lg:left-(--l) lg:h-[560px] lg:w-(--w) ${
                project ? "border-2 border-green" : "border-rule"
              }`}
            >
              {project ? (
                <>
                  <h3 className="font-display text-[22px] leading-[28px] font-bold text-ink">{project.title}</h3>
                  <p className="text-[13px] leading-[19px] text-ink">{project.desc}</p>
                  {project.repo ? (
                    <a
                      href={`https://github.com/${project.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-[11px] break-all text-green underline"
                    >
                      github.com/{project.repo}
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-muted">repository not public yet</span>
                  )}
                  <Figure src={project.design} label="system design" alt={`System design of ${project.title}`} />
                  <Figure src={project.shot} label="picture of the work" alt={`Screenshot of ${project.title}`} />
                </>
              ) : (
                <div className="flex flex-1 flex-col justify-center gap-3 px-2">
                  <PixelDua className="bob" />
                  <p className="font-display text-[26px] font-bold text-ink">Pick a cell.</p>
                  <p className="text-[14px] leading-[21px] text-muted">
                    Each block is a project. Hover or tap one to see what it does and how it is put together.
                  </p>
                </div>
              )}
            </aside>
          </div>
        </>
      )}

      <div role="tablist" className="flex gap-1 border-t border-rule bg-[#e4e4e4] px-10 py-1">
        {(
          [
            ["projects", "projects"],
            ["schema", "schema.erd"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`cursor-pointer rounded-b px-4 py-[6px] font-mono text-[11px] ${
              tab === id ? "bg-white font-bold text-green" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/** A picture slot in the detail panel; shows a labelled placeholder until the file is added in lib/data.ts. */
function Figure({ src, label, alt }: { src?: string; label: string; alt: string }) {
  return (
    <div className="relative flex min-h-[150px] flex-1 items-center justify-center overflow-hidden rounded-md border border-dashed border-rule bg-[#f6f6f4]">
      {src ? (
        <Image src={src} alt={alt} fill sizes="480px" className="object-contain" />
      ) : (
        <span className="font-mono text-[11px] text-muted">{label}</span>
      )}
    </div>
  );
}
