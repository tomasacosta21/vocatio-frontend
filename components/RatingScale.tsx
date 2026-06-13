"use client";

const SCALE = [
  { value: 1, label: "Nada" },
  { value: 2, label: "Poco" },
  { value: 3, label: "Medio" },
  { value: 4, label: "Bastante" },
  { value: 5, label: "Mucho" },
];

// Todos los círculos tienen el mismo tamaño; solo el seleccionado escala.
const CIRCLE_SIZE = 44;

interface Props {
  value: number | null;
  onChange: (v: number) => void;
  disabled?: boolean;
}

export default function RatingScale({ value, onChange, disabled }: Props) {
  return (
    <div className="w-full">
      {/* Etiquetas contextuales de los extremos */}
      <div className="flex justify-between mb-3">
        <span
          className="text-xs"
          style={{ color: "var(--ink-light)", fontFamily: "Inter, sans-serif" }}
        >
          No me interesa
        </span>
        <span
          className="text-xs"
          style={{ color: "var(--ink-light)", fontFamily: "Inter, sans-serif" }}
        >
          Me interesa mucho
        </span>
      </div>

      {/* Fila de círculos (sin línea conectora) */}
      <div className="flex">
        {SCALE.map((option) => {
          const selected = value === option.value;
          return (
            <div
              key={option.value}
              className="flex items-center justify-center"
              style={{ width: "20%" }}
            >
              <button
                type="button"
                onClick={() => onChange(option.value)}
                disabled={disabled}
                aria-label={`${option.value} — ${option.label}`}
                aria-pressed={selected}
                className={`rating-circle rounded-full${selected ? " is-selected" : ""}`}
                style={{
                  width: CIRCLE_SIZE,
                  height: CIRCLE_SIZE,
                  transform: selected ? "scale(1.18)" : "scale(1)",
                  transition:
                    "transform 200ms ease, background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Etiquetas debajo de cada círculo */}
      <div className="flex mt-3">
        {SCALE.map((option) => {
          const selected = value === option.value;
          return (
            <div key={option.value} className="text-center" style={{ width: "20%" }}>
              <span
                className="text-xs"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: selected ? "var(--accent)" : "var(--ink-light)",
                  fontWeight: selected ? 600 : 400,
                }}
              >
                {option.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
