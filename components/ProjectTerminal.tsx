"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS } from "@/lib/data";

/**
 * "Selected work" terminal: list projects on the left like `ls -lh`; hovering (or tapping)
 * a row runs `./show.sh <project>` and shows its README on the right.
 */
export function ProjectTerminal() {
  const [active, setActive] = useState(0);
  const p = PROJECTS[active];

  return (
    <div className="w-full overflow-hidden rounded-[14px] border border-[#333] bg-[#121212] font-mono text-[14px] text-[#dbdbdb] shadow-[0_12px_32px_#00000040]">
      {/* title bar */}
      <div className="relative flex h-10 items-center gap-[7px] border-b border-[#333] px-[18px]">
        <span className="size-[11px] rounded-full bg-[#5cd185]" />
        <span className="size-[11px] rounded-full bg-[#4a4a4a]" />
        <span className="size-[11px] rounded-full bg-[#4a4a4a]" />
        <span className="absolute inset-x-0 text-center text-[12px] text-[#8c8c8c]">dua@iitm: ~/projects — bash</span>
      </div>

      <div className="grid md:min-h-[519px] md:grid-cols-[532px_1fr]">
        {/* left: ls -lh */}
        <div className="p-6 md:border-r md:border-[#333] md:p-8 md:pr-[31px]">
          <p>
            <span className="text-[#5cd185]">dua@iitm:~$ c</span>d ~/projects &amp;&amp; ls -lh
          </p>
          <p className="mt-1 text-[#8c8c8c]">total {PROJECTS.length}</p>
          <ul className="mt-[6px] flex flex-col gap-1" role="listbox" aria-label="Projects">
            {PROJECTS.map((proj, i) => {
              const on = i === active;
              return (
                <li key={proj.dir}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`block h-8 w-full cursor-pointer rounded-[5px] px-[10px] text-left whitespace-pre ${
                      on ? "bg-[#5cd18529] font-bold text-[#5cd185]" : "hover:bg-[#ffffff0a]"
                    }`}
                  >
                    <span className="hidden md:inline">{`${on ? ">" : " "} drwxr-xr-x  dua  ${proj.dir}/`}</span>
                    <span className="md:hidden">{`${on ? ">" : " "} ${proj.dir}/`}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 break-words">
            <span className="text-[#5cd185]">dua@iitm:~/projects</span>$ ./show.sh {p.dir}{" "}
            <span className="caret">▌</span>
          </p>
        </div>

        {/* right: README */}
        <div className="flex flex-col gap-6 border-t border-[#333] p-6 md:border-t-0 md:flex-row md:p-7 md:pl-7" key={p.dir}>
          <div className="min-w-0 flex-1">
            <p className="text-[#5cd185]">$ cat {p.dir}/README.md</p>
            <h3 className="mt-[14px] font-display text-[30px] leading-[1.2] font-bold text-white">
              <span className="text-[#8c8c8c] md:text-white">#</span> {p.title}
            </h3>
            <p className="mt-4 max-w-[450px] font-sans text-[15px] leading-[23px] text-[#dbdbdb]">{p.desc}</p>
            <pre className="mt-[22px] text-[13px] leading-[21px] whitespace-pre-wrap text-[#8c8c8c]">
              {p.tree.map((line, i) => (
                <span key={line} className={i === 0 ? "block text-[#5cd185]" : "block"}>
                  {line}
                </span>
              ))}
            </pre>
            <p className="mt-6 text-[12px] leading-[18px]">
              <span className="text-[#8c8c8c]">stack :</span> {p.stack.join(" · ")}
            </p>
            <p className="mt-1 text-[11px] leading-[18px] break-all">
              <span className="text-[#8c8c8c]">repo  :</span>{" "}
              <a
                href={`https://github.com/${p.repo}`}
                target="_blank"
                rel="noreferrer"
                className="text-[#5cd185] hover:underline"
              >
                github.com/{p.repo}
              </a>
            </p>
          </div>

          <figure className="shrink-0 md:pt-[6px]">
            {p.thumb.href ? (
              <a href={p.thumb.href} target="_blank" rel="noreferrer" aria-label={`Open ${p.thumb.caption}`}>
                <Thumb project={p} />
              </a>
            ) : (
              <Thumb project={p} />
            )}
            <figcaption className="mt-2 text-[10px] text-[#8c8c8c]">{p.thumb.caption}</figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}

function Thumb({ project }: { project: (typeof PROJECTS)[number] }) {
  const { src, w, h } = project.thumb;
  return (
    <Image
      src={src}
      alt={`${project.title}: ${project.thumb.caption}`}
      width={w}
      height={h}
      className="h-auto w-full max-w-[330px] rounded-[4px] border border-[#999] md:w-auto"
      style={{ maxWidth: w }}
    />
  );
}
