import { ASCII, GREEN } from "@/lib/ascii-portrait";

// Split the ASCII text into plain / accent-coloured runs once, at module load.
const runs: Array<{ text: string; green: boolean }> = [];
{
  let pos = 0;
  for (const [start, end] of GREEN) {
    if (start > pos) runs.push({ text: ASCII.slice(pos, start), green: false });
    runs.push({ text: ASCII.slice(start, end), green: true });
    pos = end;
  }
  if (pos < ASCII.length) runs.push({ text: ASCII.slice(pos), green: false });
}

/**
 * The ASCII portrait inside its graph-paper frame.
 * The frame is a whole number of page-grid cells (12x14 on desktop, 10x12 on mobile) and its
 * own 56px grid is drawn unscaled, so its lines sit exactly on the page grid lines. Only the
 * text is scaled down on mobile.
 */
export function AsciiPortrait() {
  return (
    <div
      role="img"
      aria-label="ASCII-art portrait of Dua"
      className="relative h-[336px] w-[280px] shrink-0 overflow-hidden border border-[#9999994d] bg-bg [--s:0.8333] md:h-[392px] md:w-[336px] md:[--s:1]"
      style={{
        backgroundImage:
          "linear-gradient(to right, transparent 55px, #9999994d 55px 56px), linear-gradient(to bottom, transparent 55px, #9999994d 55px 56px)",
        backgroundSize: "56px 56px",
      }}
    >
      <pre
        aria-hidden
        className="absolute m-0 origin-top-left font-ascii whitespace-pre text-ink"
        style={{
          left: "calc(14px * var(--s))",
          top: "calc(28.5px * var(--s))",
          fontSize: 2.983,
          lineHeight: "3.5256px",
          transform: "scale(var(--s))",
        }}
      >
        {runs.map((r, i) =>
          r.green ? (
            <span key={i} className="text-green">
              {r.text}
            </span>
          ) : (
            r.text
          ),
        )}
      </pre>
    </div>
  );
}
