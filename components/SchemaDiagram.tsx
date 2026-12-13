"use client";

import { useState } from "react";

type Table = { id: string; x: number; y: number; rows: [string, string?][] };

const TABLES: Table[] = [
  { id: "education", x: 30, y: 40, rows: [["edu_id", "PK"], ["institute"], ["degree"], ["years"]] },
  { id: "courses", x: 410, y: 40, rows: [["course_id", "PK"], ["edu_id", "FK"], ["name"]] },
  { id: "project_skills", x: 790, y: 40, rows: [["project_id", "FK"], ["course_id", "FK"]] },
  { id: "achievements", x: 410, y: 300, rows: [["achievement_id", "PK"], ["project_id", "FK"], ["title"], ["position"]] },
  { id: "projects", x: 790, y: 300, rows: [["project_id", "PK"], ["name"], ["stack"], ["repo_url"]] },
];

const JOINS = [
  { a: "education", b: "courses", d: "M290 100H410", at: [298, 92, 392, 92], n: ["1", "N"] },
  { a: "courses", b: "project_skills", d: "M670 90H790", at: [678, 82, 772, 82], n: ["1", "N"] },
  { a: "project_skills", b: "projects", d: "M920 134V300", at: [930, 152, 930, 290], n: ["N", "1"] },
  { a: "achievements", b: "projects", d: "M670 360H790", at: [678, 352, 772, 352], n: ["N", "1"] },
] as const;

/** The portfolio drawn as a database schema. Hovering a table lights up its joins. */
export function SchemaDiagram({ onOpenProjects }: { onOpenProjects: () => void }) {
  const [active, setActive] = useState("projects");

  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 1080 480" className="block w-full min-w-[720px] font-mono">
        {JOINS.map((j) => {
          const on = j.a === active || j.b === active;
          return (
            <g key={j.d} fill={on ? "#218c54" : "#8c8c8c"}>
              <path d={j.d} stroke={on ? "#218c54" : "#b8b8b8"} strokeWidth={on ? 3 : 1.5} fill="none" />
              <text x={j.at[0]} y={j.at[1]} fontSize="13" fontWeight="bold">
                {j.n[0]}
              </text>
              <text x={j.at[2]} y={j.at[3]} fontSize="13" fontWeight="bold">
                {j.n[1]}
              </text>
            </g>
          );
        })}
        {TABLES.map((t) => {
          const on = t.id === active;
          const h = 44 + t.rows.length * 26;
          return (
            <g
              key={t.id}
              transform={`translate(${t.x} ${t.y})`}
              tabIndex={0}
              onPointerEnter={() => setActive(t.id)}
              onFocus={() => setActive(t.id)}
              onClick={() => t.id === "projects" && onOpenProjects()}
              className={t.id === "projects" ? "cursor-pointer" : ""}
            >
              <rect width="260" height={h} rx="6" fill="white" stroke={on ? "#218c54" : "#141414"} strokeWidth={on ? 3 : 1} />
              <rect width="260" height="32" rx="6" fill={on ? "#218c54" : "#141414"} />
              <text x="12" y="21" fontSize="13" fontWeight="bold" fill="white">
                {t.id}
              </text>
              {t.rows.map(([name, key], i) => (
                <g key={name} fontSize="12">
                  <text x="12" y={56 + i * 26} fill="#141414">
                    {name}
                  </text>
                  {key && (
                    <text x="228" y={56 + i * 26} fill="#218c54" fontWeight="bold">
                      {key}
                    </text>
                  )}
                </g>
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
