import { LinkLabel } from "@/components/GithubLabel";
import { EMAIL, LINKS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-6 px-6 py-[72px] md:px-[120px]">
        <p className="font-display text-[36px] font-bold text-[#e7e7e7] md:text-[48px]">Let&apos;s talk.</p>
        <a
          href={LINKS.email} target="_blank" rel="noreferrer"
          className="rounded-full bg-green px-5 py-3 text-[14px] font-bold text-white transition-opacity hover:opacity-90"
        >
          Connect with me
        </a>
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-[#c7c7c7]">
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="hover:text-white">
            <LinkLabel>GitHub</LinkLabel>
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">
            LinkedIn
          </a>
          <a href={LINKS.resume} className="hover:text-white">
            Resume
          </a>
          <a href={LINKS.email} target="_blank" rel="noreferrer" className="hover:text-white">
            {EMAIL}
          </a>
        </div>
        <p className="font-mono text-[12px] text-[#747474]">© 2026 Dua Saeed</p>
      </div>
    </footer>
  );
}
