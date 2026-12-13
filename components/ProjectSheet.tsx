"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PROJECTS, type Project } from "@/lib/data";

const COLS = 10;
const ROWS = 20;
const ROW_H = 31;
const BLOCK_ROWS = 5;
const LETTERS = "ABCDEFGHIJ".split("");

// Hopscotch positions (column, row, width in cells), in the same order as PROJECTS: top to bottom.
const CELLS = [
  { col: 1, row: 0, w: 2 },
  { col: 0, row: 5, w: 2 },
  { col: 2, row: 5, w: 2 },
  { col: 1, row: 10, w: 2 },
  { col: 0, row: 15, w: 2 },
  { col: 2, row: 15, w: 2 },
];

/** CSS position of column n, measured from the left edge of the sheet (after the row numbers). */
const colX = (n: number) => `calc(36px + (100% - 36px) * ${n / COLS})`;
const colW = (n: number) => `calc((100% - 36px) * ${n / COLS})`;

/** "Selected work" as a live spreadsheet: project cells on the left, the chosen one on the right. */
export function ProjectSheet() {
  const [active, setActive] = useState(0);
  const [full, setFull] = useState(false);
  const cell = CELLS[active];
  const project = PROJECTS[active];

  const inCol = (i: number) => i >= cell.col && i < cell.col + cell.w;
  const inRow = (i: number) => i >= cell.row && i < cell.row + BLOCK_ROWS;

  return (
    <div className="overflow-hidden rounded-xl border border-rule bg-white shadow-[0_16px_40px_#0000001f]">
      <div className="flex h-9 items-center gap-2 bg-green px-4">
        <span className="size-[10px] rounded-full bg-white" />
        <span className="size-[10px] rounded-full bg-white/45" />
        <span className="size-[10px] rounded-full bg-white/45" />
        <span className="flex-1 text-center font-mono text-[12px] text-white">dua_portfolio.xlsx</span>
      </div>

      <div className="flex h-9 items-center gap-2 border-b border-rule bg-[#f3f3f3] px-2 font-mono text-[11px] text-ink">
        <span className="w-[68px] shrink-0 rounded-sm border border-rule bg-white px-2 py-[3px]">
          {`${LETTERS[cell.col]}${cell.row + 1}`}
        </span>
        <span className="font-bold text-muted">fx</span>
        <span className="min-w-0 flex-1 truncate rounded-sm border border-rule bg-white px-2 py-[3px]">
          <span key={active} className="type-in inline-block">
            {`=OPEN("${project.title}")`}
          </span>
        </span>
      </div>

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

      <div className="relative grid grid-cols-2 gap-2 p-3 lg:block lg:h-[620px] lg:p-0">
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
              className={`absolute inset-x-0 border-b border-[#e4e4e4] transition-colors ${inRow(i) ? "bg-[#218c5414]" : ""}`}
              style={{ top: i * ROW_H, height: ROW_H }}
            >
              <span
                className={`flex h-full w-9 items-center justify-center font-mono text-[10px] transition-colors ${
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
              data-buddy
              aria-pressed={on}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ "--l": colX(c.col), "--t": `${c.row * ROW_H}px`, "--w": colW(c.w) } as CSSProperties}
              className={`relative flex cursor-pointer flex-col items-start justify-center gap-2 border p-3 text-left transition-colors lg:absolute lg:top-(--t) lg:left-(--l) lg:h-[155px] lg:w-(--w) ${
                on ? "z-10 border-green bg-[#e3f2e9] shadow-[0_0_0_2px_#218c54]" : "border-ink bg-white"
              }`}
            >
              <span className="flex size-[60px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-rule bg-white">
                {p.logo ? (
                  <Image src={p.logo} alt="" width={56} height={56} className="size-[50px] object-contain" />
                ) : (
                  <span className="font-display text-[20px] font-bold text-green">{p.mark}</span>
                )}
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[17px] leading-[21px] font-bold text-ink">{p.title}</span>
                <span className="font-mono text-[11px] leading-[15px] font-bold text-[#2f2f2f]">
                  {p.stack.slice(0, 3).join(" · ")}
                </span>
              </span>
              <span className={`absolute top-2 right-3 font-mono text-[12px] font-bold ${on ? "text-green" : "text-muted"}`}>
                {i + 1}
              </span>
              {on && <span aria-hidden className="absolute -right-1 -bottom-1 size-2 bg-green ring-2 ring-white" />}
            </button>
          );
        })}

        <aside
          aria-live="polite"
          style={{ "--l": colX(4), "--w": colW(6) } as CSSProperties}
          className="col-span-2 h-[480px] border-2 border-green bg-white p-3 lg:absolute lg:top-0 lg:left-(--l) lg:h-[620px] lg:w-(--w)"
        >
          <ProjectCard key={project.dir} project={project} onExpand={() => setFull(true)} />
        </aside>
      </div>

      {full && <ProjectDialog project={project} onClose={() => setFull(false)} />}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "GitHub", href: project.repo && `https://github.com/${project.repo}` },
    { label: "Report", href: project.report },
    { label: "Live", href: project.live },
  ];
  return (
    <span className="flex shrink-0 gap-3 font-mono text-[13px] font-bold">
      {links.map(
        (l) =>
          l.href && (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-green underline">
              {l.label}
            </a>
          ),
      )}
    </span>
  );
}

/** The card beside the cells: name, links and the selected project's one diagram. */
function ProjectCard({ project, onExpand }: { project: Project; onExpand: () => void }) {
  const [showConclusions, setShowConclusions] = useState(false);
  const { diagram, conclusions } = project;

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[24px] leading-[30px] font-bold text-ink">{project.title}</h3>
        <ProjectLinks project={project} />
      </div>
      <p className="text-[14px] leading-[20px] text-ink">{project.desc}</p>

      {conclusions && (
        <div className="flex gap-2">
          {[false, true].map((tab) => (
            <button
              key={String(tab)}
              type="button"
              aria-pressed={showConclusions === tab}
              onClick={() => setShowConclusions(tab)}
              className={`cursor-pointer rounded border px-3 py-1 font-mono text-[12px] ${
                showConclusions === tab ? "border-green bg-[#e3f2e9] font-bold text-green" : "border-rule text-ink"
              }`}
            >
              {tab ? "conclusions" : diagram.label}
            </button>
          ))}
        </div>
      )}

      {conclusions && showConclusions ? (
        <ul className="flex min-h-0 flex-1 flex-col justify-center gap-4 overflow-auto rounded-md border border-rule bg-[#fbfbfa] p-5">
          {conclusions.map((c) => (
            <li key={c} className="flex gap-3 text-[17px] leading-[25px] text-ink">
              <span aria-hidden className="shrink-0 font-mono font-bold whitespace-nowrap text-green">
                |--
              </span>
              {c}
            </li>
          ))}
        </ul>
      ) : (
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Open the ${diagram.label} of ${project.title} full screen`}
          className="relative min-h-0 flex-1 cursor-zoom-in overflow-hidden rounded-md border border-rule bg-[#fffdf9]"
        >
          <Image src={diagram.src} alt={`${project.title}: ${diagram.label}`} fill unoptimized className="object-contain p-1" />
        </button>
      )}
    </div>
  );
}

/** The diagram on the whole screen. */
function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { diagram } = project;

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={`${project.title}: ${diagram.label}`}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#fffdf9] p-0"
    >
      <div className="flex h-full flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-[24px] font-bold text-ink">{project.title}</h3>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="cursor-pointer rounded border border-ink px-4 py-1 font-mono text-[13px] font-bold hover:bg-ink hover:text-white"
          >
            close
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <Image src={diagram.src} alt={`${project.title}: ${diagram.label}`} fill unoptimized className="object-contain" />
        </div>
      </div>
    </dialog>
  );
}
