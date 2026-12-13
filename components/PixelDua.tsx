// Small original pixel character with long wavy hair, drawn square by square.
const MAP = [
  "...HHHHHH...",
  "..HHHHHHHH..",
  ".HHHHHHHHHH.",
  ".HHSSSSSSHH.",
  "HHSSSSSSSSHH",
  "HHSKSSSSKSHH",
  ".HSSSSSSSSH.",
  ".HHSSMMSSHH.",
  "HHH.SSSS.HHH",
  "HHGGGGGGGGHH",
  ".HHGGGGGGHH.",
  ".SHGGGGGGHS.",
  "HHSGGGGGGSHH",
  "HH.PPPPPP.HH",
  "...PP..PP...",
  "...PP..PP...",
  "..KKK..KKK..",
];

const COLOURS: Record<string, string> = {
  H: "#2a1f1a",
  S: "#c99372",
  K: "#141414",
  M: "#9c4f4f",
  G: "#218c54",
  P: "#3c4a63",
};

export function PixelDua({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 17" width="48" height="68" shapeRendering="crispEdges" className={className} aria-hidden>
      {MAP.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLOURS[c]} />,
        ),
      )}
    </svg>
  );
}
