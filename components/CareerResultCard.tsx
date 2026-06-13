"use client";

import { useEffect, useState } from "react";
import { CareerResult } from "@/lib/types";

function CompatibilityBar({ percentage }: { percentage: number }) {
  // Anima de 0% al valor real al montar.
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setWidth(percentage));
    return () => cancelAnimationFrame(frame);
  }, [percentage]);

  return (
    <div
      className="w-full h-1.5 rounded-full"
      style={{ backgroundColor: "var(--border)" }}
    >
      <div
        className="h-full rounded-full"
        style={{
          width: `${width}%`,
          backgroundColor: "var(--accent)",
          transition: "width 700ms ease-out",
        }}
      />
    </div>
  );
}

interface Props {
  result: CareerResult;
  rank: number;
}

export default function CareerResultCard({ result, rank }: Props) {
  const [expandido, setExpandido] = useState(false);
  const principal = rank === 1;

  return (
    <div
      className="rounded-2xl border p-6"
      style={{
        borderColor: principal ? "var(--accent)" : "var(--border)",
        borderWidth: principal ? "2px" : "1.5px",
        backgroundColor: principal ? "var(--accent-soft)" : "var(--white)",
      }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-baseline gap-3">
          <span
            className="text-sm font-semibold"
            style={{ color: "var(--accent)", fontFamily: "Inter, sans-serif" }}
          >
            #{rank}
          </span>
          <h3
            className="font-display"
            style={{
              color: "var(--ink)",
              fontSize: principal ? "26px" : "20px",
              lineHeight: 1.2,
            }}
          >
            {result.careerName}
          </h3>
        </div>
        <span
          className="text-sm font-semibold px-3 py-1 rounded-full flex-shrink-0"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--white)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {result.percentage}%
        </span>
      </div>

      <CompatibilityBar percentage={result.percentage} />

      <p
        className="text-sm mt-4 leading-relaxed"
        style={{
          color: "var(--ink-light)",
          fontFamily: "Inter, sans-serif",
          fontWeight: 300,
        }}
      >
        {result.summary}
      </p>

      <button
        onClick={() => setExpandido(!expandido)}
        className="mt-4 text-sm font-medium flex items-center gap-1 transition-opacity hover:opacity-70 cursor-pointer"
        style={{
          color: "var(--accent)",
          fontFamily: "Inter, sans-serif",
          background: "none",
          border: "none",
          padding: 0,
        }}
        aria-expanded={expandido}
      >
        {expandido ? "▲ Ocultar reglas activadas" : "▼ Ver reglas activadas"}
      </button>

      {expandido && (
        <div
          className="mt-4 rounded-xl p-4"
          style={{
            backgroundColor: "var(--white)",
            border: "1px solid var(--border)",
            borderLeft: "3px solid var(--accent)",
          }}
        >
          <p
            className="text-xs font-medium mb-3 uppercase tracking-wide"
            style={{ color: "var(--accent)", fontFamily: "Inter, sans-serif" }}
          >
            Reglas activadas por el motor
          </p>
          <ul className="flex flex-col gap-2">
            {result.activatedRules.map((rule) => (
              <li
                key={rule.id}
                className="flex items-start gap-2 text-sm"
                style={{
                  color: "var(--ink)",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 300,
                }}
              >
                <span style={{ color: "var(--accent)", flexShrink: 0 }}>→</span>
                {rule.description}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
