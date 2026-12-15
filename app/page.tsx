import Image from "next/image";
import { AsciiPortrait } from "@/components/AsciiPortrait";
import { Buddy } from "@/components/Buddy";
import { LinkLabel } from "@/components/GithubLabel";
import { Footer } from "@/components/Footer";
import { HeroIntro } from "@/components/HeroIntro";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SideRails } from "@/components/SideRails";
import { Timeline } from "@/components/Timeline";
import { ACHIEVEMENTS } from "@/lib/data";

export default function Home() {
  return (
    <>
      <SideRails />
      <Buddy />
      <div className="grid-paper">
        <div className="grid-container">
          {/* 1 · Hero */}
          <section
            id="hero"
            aria-label="Introduction"
            className="flex min-h-[784px] flex-col px-7 pt-28 pb-24 md:justify-start md:pr-14 md:pl-[196px] md:pt-[168px]"
          >
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-14">
              <AsciiPortrait />
              <HeroIntro />
            </div>
          </section>

          {/* 2 · Resume */}
          <section id="resume" className="px-4 pt-20 pb-12 md:px-24 md:pt-[110px]">
            <div className="rounded-3xl border border-white/80 bg-white/55 p-3 shadow-[0_8px_40px_#0000001a] backdrop-blur-md md:p-9">
              <h2 className="mb-6 px-2 pt-2 font-display text-[32px] leading-[1.25] font-bold text-[#1a1a1a] md:px-0 md:pt-0 md:text-[44px]">
                Experience &amp; Education
              </h2>
              <Timeline />
            </div>
          </section>

          {/* 3 · Projects */}
          <section id="projects" className="scroll-mt-2 px-4 pt-12 pb-16 md:pr-6 md:pl-24 md:pt-[48px]">
            <h2 className="mb-8 font-display text-[32px] leading-[1.25] font-bold text-[#1a1a1a] md:text-[44px]">
              Selected work
            </h2>
            <ProjectShowcase />
          </section>

          {/* 4 · Research & achievements */}
          <section id="achievements" className="px-6 pt-14 pb-12 md:px-24">
            <h2 className="mb-6 font-display text-[32px] leading-[1.25] font-bold text-[#1a1a1a] md:text-[44px]">
              Research &amp; achievements
            </h2>
            <ul className="border-t border-[#c7c7c7]">
              {ACHIEVEMENTS.map((a) => (
                <li
                  key={a.title}
                  data-buddy
                  className="flex flex-col gap-3 border-b border-[#c7c7c7] py-[14px] md:flex-row md:items-center md:gap-8"
                >
                  <span className="font-mono text-[13px] text-[#747474] md:w-[140px] md:shrink-0">{a.date}</span>
                  <span className="text-[18px] leading-[26px] font-bold text-[#1a1a1a] md:flex-1 md:text-[20px]">
                    {a.title}
                  </span>
                  <a
                    href={a.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[13px] whitespace-nowrap text-green hover:underline"
                  >
                    <LinkLabel>{a.link.label}</LinkLabel>
                  </a>
                  <a
                    href={a.link.href}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={-1}
                    aria-hidden
                    className="shrink-0"
                  >
                    <Image
                      src={a.img.src}
                      alt=""
                      width={a.img.w}
                      height={a.img.h}
                      className={`rounded-[4px] shadow-[0_6px_16px_#0000002e] ${a.img.bordered ? "border border-[#999]" : ""}`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
