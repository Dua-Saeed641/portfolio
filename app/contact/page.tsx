import type { Metadata } from "next";
import { PageHead, PageShell } from "@/components/PageShell";
import { CONTACT_ROWS, LINKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact — Dua Saeed",
  description: "Open to Data Engineering and Data Analytics roles. Email is the fastest way to reach me.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHead
        prompt="$ ./contact.sh"
        title="Let's talk."
        size="72"
        intro="Open to Data Engineering and Data Analytics roles. Email is the fastest way to reach me."
      />
      <a
        href={LINKS.email}
        target="_blank"
        rel="noreferrer"
        className="rounded-full bg-green px-[22px] py-3 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
      >
        Connect with me
      </a>
      <hr className="w-full border-t border-rule" />
      <dl className="flex w-full flex-col gap-8">
        {CONTACT_ROWS.map((row) => (
          <div key={row.label} className="flex flex-col gap-1 md:flex-row md:gap-12">
            <dt className="font-mono text-[12px] font-bold text-muted md:w-[180px] md:shrink-0 md:pt-[5px]">
              {row.label}
            </dt>
            <dd>
              <a
                href={row.href}
                target="_blank"
                rel="noreferrer"
                className="text-[17px] font-medium break-all text-green hover:underline md:text-[20px]"
              >
                {row.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className="font-mono text-[12px] text-muted">© 2026 Dua Saeed</p>
    </PageShell>
  );
}
