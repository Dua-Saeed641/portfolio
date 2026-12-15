"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LinkLabel } from "@/components/GithubLabel";
import { PROJECTS, type Project } from "@/lib/data";

/** "Selected work": one card per project, the story on the left and the picture on the right. */
export function ProjectShowcase() {
  return (
    <div className="flex flex-col gap-8">
      {PROJECTS.map((p, i) => (
        <ShowcaseCard key={p.dir} project={p} index={i} />
      ))}
    </div>
  );
}

type Face = { src: string; label: string; alt: string; fit?: "cover" | "contain"; href?: string };

function ShowcaseCard({ project, index }: { project: Project; index: number }) {
  const [viewer, setViewer] = useState<Face | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [showConclusions, setShowConclusions] = useState(false);
  const { diagram, shot, conclusions } = project;

  const repo = project.repo && `https://github.com/${project.repo}`;
  const main = project.live ?? repo;
  const host = project.live ? new URL(project.live).hostname.replace(/^www\./, "") : "";
  const mainLabel = host.length <= 20 ? `open ${host}` : "open live site";
  const links = [
    { label: "GitHub", href: project.live && repo },
    { label: "Report", href: project.report },
  ];

  const system: Face = { src: diagram.src, label: diagram.label, alt: `${project.title}: ${diagram.label}` };
  const live: Face | null = shot
    ? {
        src: shot.src,
        label: shot.label ?? "live site",
        alt: `${project.title}: ${shot.label ?? "the live site"}`,
        fit: shot.fit ?? "cover",
        href: shot.href,
      }
    : null;

  return (
    <article className="relative border border-rule bg-white p-5 shadow-[0_14px_36px_#00000014] md:p-6">
      {/* selection handles, like a picked range in a spreadsheet */}
      {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((corner) => (
        <span key={corner} aria-hidden className={`absolute size-2 bg-green ${corner}`} />
      ))}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col items-start gap-3">
          <header data-buddy className="flex min-h-[68px] w-full items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-rule bg-white">
              {project.logo ? (
                <Image src={project.logo} alt="" width={40} height={40} className="size-9 object-contain" />
              ) : (
                <span className="font-display text-[16px] font-bold text-green">{project.mark}</span>
              )}
            </span>
            <h3 className="text-[19px] font-bold text-ink">{project.title}</h3>
            <span className="ml-auto pr-16 font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</span>
          </header>

          <p className="font-display text-[26px] leading-[1.2] font-bold text-ink">{project.headline}</p>
          <p className="text-[15px] leading-[23px] text-[#4d4d4d]">{project.desc}</p>
          <p className="font-mono text-[12px] font-bold text-ink">{project.stack.join(" · ")}</p>

          <dl className="grid w-full grid-cols-2 gap-4 border-t-2 border-dashed border-rule pt-4">
            {project.stats.map((s) => (
              <div key={s.label} className="flex flex-col items-start gap-[6px]">
                <dd className="font-display text-[24px] leading-none font-bold text-ink">{s.value}</dd>
                <dt className="rounded bg-[#e3f2e9] px-2 py-[2px] font-mono text-[12px] font-bold text-green">{s.label}</dt>
                <dd className="text-[13px] leading-[18px] text-[#4d4d4d]">{s.note}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center gap-5 pt-1">
            {main ? (
              <a
                href={main}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-green px-5 py-[10px] text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              >
                {project.live ? mainLabel : <LinkLabel>GitHub</LinkLabel>}
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setViewer(system)}
                className="cursor-pointer rounded-full bg-green px-5 py-[10px] text-[14px] font-medium text-white transition-opacity hover:opacity-90"
              >
                see how it works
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
                    className="font-mono text-[13px] font-bold text-green hover:underline"
                  >
                    <LinkLabel>{l.label}</LinkLabel>
                  </a>
                ),
            )}
          </div>
        </div>

        <div className="flex h-[340px] flex-col gap-2 lg:h-[400px]">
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
                  {tab ? "conclusions" : "overview"}
                </button>
              ))}
            </div>
          )}

          {conclusions && showConclusions ? (
            <ul className="flex min-h-0 flex-1 flex-col justify-center gap-3 overflow-auto rounded-xl border border-rule bg-[#fffdf9] p-5">
              {conclusions.map((c) => (
                <li key={c} className="flex gap-3 text-[16px] leading-[23px] text-ink">
                  <span aria-hidden className="shrink-0 font-mono font-bold whitespace-nowrap text-green">
                    |--
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          ) : live ? (
            // the live picture by default; hovering turns it over to the system design
            <div
              data-flip
              className="relative min-h-0 flex-1"
              onMouseEnter={() => setFlipped(true)}
              onMouseLeave={() => setFlipped(false)}
            >
              <FaceButton face={live} onOpen={() => setViewer(live)} shown={!flipped} />
              <FaceButton face={system} onOpen={() => setViewer(system)} shown={flipped} />
            </div>
          ) : (
            <FaceButton face={system} onOpen={() => setViewer(system)} plain />
          )}
        </div>
      </div>

      {viewer && <Viewer title={project.title} face={viewer} onClose={() => setViewer(null)} />}
    </article>
  );
}

/** One side of the picture. It squeezes away (and the other side opens) when the card flips. */
function FaceButton({
  face,
  onOpen,
  shown = true,
  plain,
}: {
  face: Face;
  onOpen: () => void;
  shown?: boolean;
  plain?: boolean;
}) {
  const className = `cursor-zoom-in overflow-hidden rounded-xl border border-rule bg-[#fffdf9] ${
    plain ? "relative min-h-0 flex-1" : "absolute inset-0"
  }`;
  const style = plain
    ? undefined
    : {
        transform: shown ? "scaleX(1)" : "scaleX(0)",
        // the old side closes first, then the new side opens
        transition: `transform 0.3s ease-${shown ? "out" : "in"} ${shown ? "0.3s" : "0s"}`,
        pointerEvents: shown ? ("auto" as const) : ("none" as const),
      };
  const inner = (
    <>
      <Image
        src={face.src}
        alt={face.alt}
        fill
        unoptimized
        className={face.fit === "cover" ? "object-cover object-top" : "object-contain p-3"}
      />
      {!plain && (
        <span className="absolute top-2 left-2 rounded bg-white/90 px-2 py-[2px] font-mono text-[11px] font-bold text-green shadow">
          {face.label}
        </span>
      )}
    </>
  );

  if (face.href) {
    return (
      <a
        href={face.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${face.label}`}
        tabIndex={shown ? 0 : -1}
        className={className}
        style={style}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open the ${face.label} full screen`}
      tabIndex={shown ? 0 : -1}
      className={className}
      style={style}
    >
      {inner}
    </button>
  );
}

/** An image on the whole screen. */
function Viewer({ title, face, onClose }: { title: string; face: Face; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={face.alt}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#fffdf9] p-0"
    >
      <div className="flex h-full flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-[24px] font-bold text-ink">
            {title} <span className="font-mono text-[13px] font-normal text-muted">{face.label}</span>
          </h3>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="cursor-pointer rounded border border-ink px-4 py-1 font-mono text-[13px] font-bold hover:bg-ink hover:text-white"
          >
            close
          </button>
        </div>
        <div className="relative min-h-0 flex-1">
          <Image src={face.src} alt={face.alt} fill unoptimized className="object-contain" />
        </div>
      </div>
    </dialog>
  );
}
