"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";

/** "Selected work": one large card per project, story on the left and its diagram on the right. */
export function ProjectShowcase() {
  return (
    <div className="flex flex-col gap-10">
      {PROJECTS.map((p, i) => (
        <ShowcaseCard key={p.dir} project={p} index={i} />
      ))}
    </div>
  );
}

function ShowcaseCard({ project, index }: { project: Project; index: number }) {
  const [full, setFull] = useState(false);
  const [showConclusions, setShowConclusions] = useState(false);
  const { diagram, conclusions } = project;

  const href = project.live ?? (project.repo && `https://github.com/${project.repo}`);
  const label = project.live ? `open ${new URL(project.live).hostname}` : "view on GitHub";
  const links = [
    { label: "GitHub", href: project.live && project.repo && `https://github.com/${project.repo}` },
    { label: "Report", href: project.report },
  ];

  return (
    <article className="relative border border-rule bg-white p-5 shadow-[0_14px_36px_#00000014] md:p-8">
      {/* selection handles, like a picked range in a spreadsheet */}
      {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((corner) => (
        <span key={corner} aria-hidden className={`absolute size-2 bg-green ${corner}`} />
      ))}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col items-start gap-4">
          <header data-buddy className="flex min-h-[68px] w-full items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-rule bg-white">
              {project.logo ? (
                <Image src={project.logo} alt="" width={44} height={44} className="size-10 object-contain" />
              ) : (
                <span className="font-display text-[17px] font-bold text-green">{project.mark}</span>
              )}
            </span>
            <h3 className="text-[20px] font-bold text-ink">{project.title}</h3>
            <span className="ml-auto pr-16 font-mono text-[12px] text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          </header>

          <p className="font-display text-[28px] leading-[1.2] font-bold text-ink md:text-[32px]">{project.headline}</p>
          <p className="text-[16px] leading-[26px] text-[#4d4d4d]">{project.desc}</p>
          <p className="font-mono text-[12px] font-bold text-ink">{project.stack.join(" · ")}</p>

          <dl className="grid w-full grid-cols-2 gap-5 border-t-2 border-dashed border-rule pt-5">
            {project.stats.map((s) => (
              <div key={s.label} className="flex flex-col items-start gap-2">
                <dt className="order-2 rounded bg-[#e3f2e9] px-2 py-[2px] font-mono text-[12px] font-bold text-green">
                  {s.label}
                </dt>
                <dd className="order-1 font-display text-[28px] leading-none font-bold text-ink">{s.value}</dd>
                <dd className="order-3 text-[14px] leading-[20px] text-[#4d4d4d]">{s.note}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-5 pt-2">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-green px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
              >
                {label} →
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setFull(true)}
                className="cursor-pointer rounded-full bg-green px-6 py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
              >
                see how it works →
              </button>
            )}
            {links.map(
              (l) =>
                l.href && (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[13px] font-bold text-green underline"
                  >
                    {l.label}
                  </a>
                ),
            )}
          </div>
        </div>

        <div className="flex min-h-[320px] flex-col gap-2 lg:min-h-[500px]">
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
            <ul className="flex flex-1 flex-col justify-center gap-4 rounded-xl border border-rule bg-[#fffdf9] p-6">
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
              onClick={() => setFull(true)}
              aria-label={`Open the ${diagram.label} of ${project.title} full screen`}
              className="relative min-h-[300px] flex-1 cursor-zoom-in overflow-hidden rounded-xl border border-rule bg-[#fffdf9]"
            >
              <Image src={diagram.src} alt={`${project.title}: ${diagram.label}`} fill unoptimized className="object-contain p-3" />
            </button>
          )}
        </div>
      </div>

      {full && <ProjectDialog project={project} onClose={() => setFull(false)} />}
    </article>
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
