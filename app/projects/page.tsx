import { LinkLabel } from "@/components/GithubLabel";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHead, PageShell } from "@/components/PageShell";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects — Dua Saeed",
  description: "Pipelines, analytics and apps.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageShell>
        <PageHead
          prompt="$ ls -lh ~/projects"
          title="Projects"
          intro="Pipelines, analytics and apps."
        />
        <div className="grid w-full gap-6 md:grid-cols-2">
          {PROJECTS.map((p) => (
            <article
              key={p.dir}
              className="flex flex-col items-start gap-[10px] rounded-xl border border-rule bg-[#ffffff8c] p-6"
            >
              <h2 className="font-display text-[24px] font-bold text-ink">{p.title}</h2>
              <p className="text-[15px] leading-[23px] text-ink">{p.desc}</p>
              <p className="font-mono text-[12px] text-muted">{p.stack.join(" · ")}</p>
              {p.repo && <a
                href={`https://github.com/${p.repo}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[12px] font-bold text-green hover:underline"
              >
                <LinkLabel>GitHub</LinkLabel>
              </a>}
            </article>
          ))}
        </div>
      </PageShell>
      <Footer />
    </>
  );
}
