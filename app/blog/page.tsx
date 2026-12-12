import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PageHead, PageShell } from "@/components/PageShell";
import { BLOG_POST, LINKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog — Dua Saeed",
  description: "Notes on data pipelines, retrieval and what breaks when real data arrives. Published on Medium.",
};

export default function BlogPage() {
  return (
    <>
      <PageShell>
        <PageHead
          prompt="$ ls ~/writing"
          title="Blog"
          intro="Notes on data pipelines, retrieval and what breaks when real data arrives. Published on Medium."
        />
        <div className="w-full border-t border-rule">
          <article className="flex flex-col items-start gap-3 border-b border-rule py-10">
            <p className="font-mono text-[12px] text-muted">{BLOG_POST.date}</p>
            <h2 className="font-display text-[28px] leading-[1.2] font-bold text-ink md:text-[34px]">
              <a href={BLOG_POST.href} target="_blank" rel="noreferrer" className="hover:underline">
                {BLOG_POST.title}
              </a>
            </h2>
            <p className="max-w-[1000px] text-[16px] leading-6 text-ink">{BLOG_POST.desc}</p>
            <a
              href={BLOG_POST.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] font-bold text-green hover:underline"
            >
              Read on Medium
            </a>
          </article>
        </div>
        <a
          href={LINKS.medium}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[13px] font-bold text-green hover:underline"
        >
          More on Medium
        </a>
      </PageShell>
      <Footer />
    </>
  );
}
