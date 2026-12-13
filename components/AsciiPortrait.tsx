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

/** The ASCII portrait on white squares that line up with the 28px page grid: 9x11 on mobile, 13x15 on desktop. */
export function AsciiPortrait() {
  return (
    <div
      role="img"
      aria-label="ASCII-art portrait of Dua"
      className="relative h-[308px] w-[252px] shrink-0 overflow-hidden bg-white shadow-[0_0_0_1px_#99999966,0_8px_30px_#00000014] [--s:0.81] md:h-[420px] md:w-[364px] md:[--s:1.17]"
      style={{
        backgroundImage:
          "linear-gradient(to right, #99999938 1px, transparent 1px), linear-gradient(to bottom, #99999938 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <pre
        aria-hidden
        className="scan-in absolute top-7 left-0 m-0 origin-top-left font-ascii whitespace-pre text-ink [-webkit-text-stroke:0.12px_currentColor] md:top-5"
        style={{ fontSize: 2.983, lineHeight: "3.5256px", transform: "scale(var(--s))" }}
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
