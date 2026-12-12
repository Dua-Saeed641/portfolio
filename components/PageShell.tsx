import type { ReactNode } from "react";

/** Graph-paper body used by the Resume / Projects / Blog / Contact pages. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="grid-paper">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-6 pt-[120px] pb-24 md:px-[196px] md:pt-[140px]">
        {children}
      </div>
    </main>
  );
}

export function PageHead({
  prompt,
  title,
  intro,
  size = "64",
}: {
  prompt: string;
  title: string;
  intro?: string;
  size?: "64" | "72";
}) {
  return (
    <>
      <p className="font-mono text-[14px] text-green">{prompt}</p>
      <h1
        className={`font-display leading-[1.2] font-bold text-ink ${
          size === "72" ? "text-[48px] md:text-[72px]" : "text-[44px] md:text-[64px]"
        }`}
      >
        {title}
      </h1>
      {intro && <p className="max-w-[860px] text-[17px] text-muted md:text-[18px]">{intro}</p>}
    </>
  );
}
