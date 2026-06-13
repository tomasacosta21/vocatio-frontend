"use client";

import { InterviewProgress } from "@/lib/types";

// Etiquetas de presentación para las áreas que envía el backend.
const AREA_LABELS: Record<string, string> = {
  "tecnología": "Tecnología",
  tecnologia: "Tecnología",
  salud: "Salud",
  social: "Social",
  "economía": "Economía",
  economia: "Economía",
  arte_diseno: "Arte y diseño",
  "comunicación": "Comunicación",
  comunicacion: "Comunicación",
  leyes: "Leyes",
  "investigación": "Investigación",
  investigacion: "Investigación",
};

function areaLabel(area: string): string {
  return AREA_LABELS[area] ?? area.replace(/_/g, " ");
}

interface Props {
  progress: InterviewProgress;
  area: string;
}

export default function ProgressBar({ progress, area }: Props) {
  const porcentaje = Math.min(
    (progress.answered / progress.maxQuestions) * 100,
    100
  );

  return (
    <div className="w-full mb-10">
      <div className="flex items-center justify-between mb-3">
        <p
          className="text-sm"
          style={{ color: "var(--ink-light)", fontFamily: "Inter, sans-serif" }}
        >
          Pregunta {progress.answered + 1} de hasta {progress.maxQuestions}
        </p>
        <span
          className="text-xs font-medium px-3 py-1 rounded-full"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent)",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {areaLabel(area)}
        </span>
      </div>

      <div
        className="w-full h-1 rounded-full"
        style={{ backgroundColor: "var(--border)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${porcentaje}%`, backgroundColor: "var(--accent)" }}
        />
      </div>
    </div>
  );
}
