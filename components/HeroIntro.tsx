import Image from "next/image";
import { EMAIL, LINKS } from "@/lib/data";

const SOCIALS = [
  { href: LINKS.github, label: "GitHub", icon: "/icons/github.svg" },
  { href: LINKS.linkedin, label: "LinkedIn", icon: "/icons/linkedin.svg" },
  { href: LINKS.orcid, label: "ORCID", icon: "/icons/orcid.svg" },
];

export function HeroIntro() {
  return (
    <div className="flex w-full max-w-[656px] flex-col items-start gap-4">
      <h1 className="font-display text-[44px] leading-[60px] font-bold text-ink md:text-[56px] md:leading-[80px]">
        hi, <span className="text-green">Dua</span> here.
        <span className="caret text-green" aria-hidden>
          |
        </span>
      </h1>
      <p className="text-[18px] leading-[26px] text-[#4d4d4d] md:text-[20px] md:leading-[30px]">
        <strong className="font-bold text-ink">Data pipeline engineer.</strong> I turn messy data into{" "}
        <strong className="font-bold text-green">clean, queryable systems</strong>: ETL, SQL, Python and AI-ready
        pipelines, with a little help from AI.
      </p>
      <p className="text-[18px] text-ink">
        <strong className="font-bold text-green">Open to </strong>
        <a href={`mailto:${EMAIL}`} className="font-medium text-green underline">
          Data Engineering and Data Analytics roles.
        </a>
      </p>
      <div className="flex flex-col items-start gap-4">
        <div className="flex gap-3">
          <a
            href={LINKS.email}
            className="flex items-center justify-center gap-2 rounded-full bg-green px-[22px] py-3 text-[15px] font-medium whitespace-nowrap text-white transition-opacity hover:opacity-90"
          >
            <Image src="/icons/mail.svg" alt="" width={17} height={17} />
            Email me
          </a>
          <a
            href={LINKS.resume}
            className="flex items-center justify-center rounded-full border-[1.2px] border-ink bg-[#ffffff59] px-[22px] py-3 text-[15px] font-medium whitespace-nowrap text-ink transition-colors hover:bg-ink hover:text-white"
          >
            Resume
          </a>
        </div>
        <div className="flex gap-[10px]">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex size-11 items-center justify-center rounded-full border border-[#8c8c8c] bg-[#ffffff59] transition-colors hover:border-green hover:bg-[#218c5424]"
            >
              <Image src={s.icon} alt="" width={19} height={19} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
