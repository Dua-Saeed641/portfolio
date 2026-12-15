import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { LinkLabel } from "@/components/GithubLabel";
import { PageHead, PageShell } from "@/components/PageShell";
import { LINKS, RESUME } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume — Dua Saeed",
  description: RESUME.summary,
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex w-full flex-col gap-3 border-b border-rule py-6 md:flex-row md:gap-12">
      <h2 className="font-mono text-[13px] font-bold text-green md:w-[180px] md:shrink-0">{label}</h2>
      <div className="min-w-0 flex-1">{children}</div>
    </section>
  );
}

function GitHub({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="font-mono text-[12px] font-bold text-green hover:underline">
      <LinkLabel>GitHub</LinkLabel>
    </a>
  );
}

export default function ResumePage() {
  return (
    <>
      <PageShell>
        <PageHead prompt="$ cat resume.md" title="Resume" />
        <div className="flex gap-3">
          <a
            href={LINKS.resume}
            className="rounded-full bg-green px-[22px] py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Download PDF
          </a>
          <a
            href={LINKS.email}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-[1.2px] border-ink bg-[#ffffff59] px-[22px] py-3 text-[15px] font-medium text-ink transition-colors hover:bg-ink hover:text-white"
          >
            Email me
          </a>
        </div>

        <div className="w-full border-t border-rule">
          <Row label="SUMMARY">
            <p className="text-[17px] leading-[26px] text-ink">{RESUME.summary}</p>
          </Row>

          <Row label="SKILLS">
            <dl className="flex flex-col gap-4">
              {RESUME.skills.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 md:flex-row md:gap-0">
                  <dt className="font-mono text-[12px] font-bold text-muted md:w-[210px] md:shrink-0 md:pt-[3px]">{k}</dt>
                  <dd className="text-[15px] leading-[22px] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Row>

          <Row label="PROJECTS">
            <div className="flex flex-col gap-8">
              {RESUME.projects.map((p) => (
                <article key={p.title} className="flex flex-col gap-2">
                  <h3 className="text-[20px] font-bold text-ink">{p.title}</h3>
                  <p className="font-mono text-[12px] text-muted">{p.meta}</p>
                  <ul className="flex flex-col gap-[6px]">
                    {p.bullets.map((b) => (
                      <li key={b} className="text-[15px] leading-[22px] text-ink">
                        •&nbsp; {b}
                      </li>
                    ))}
                  </ul>
                  <div>
                    <GitHub href={p.github} />
                  </div>
                </article>
              ))}
            </div>
          </Row>

          <Row label="EDUCATION">
            <div className="flex flex-col gap-5">
              {RESUME.education.map((e) => (
                <div key={e.title} className="flex flex-col gap-[3px]">
                  <h3 className="text-[18px] font-bold text-ink">{e.title}</h3>
                  <p className="text-[14px] text-muted">{e.sub}</p>
                  <p className="font-mono text-[12px] text-green">{e.date}</p>
                </div>
              ))}
            </div>
          </Row>

          <Row label="ACHIEVEMENTS">
            <div className="flex flex-col gap-5">
              {RESUME.achievements.map((a) => (
                <div key={a.title} className="flex flex-col gap-[3px]">
                  <h3 className="text-[18px] font-bold text-ink">{a.title}</h3>
                  <p className="text-[14px] text-muted">{a.sub}</p>
                  <div>
                    <GitHub href={a.github} />
                  </div>
                </div>
              ))}
            </div>
          </Row>
        </div>
      </PageShell>
      <Footer />
    </>
  );
}
