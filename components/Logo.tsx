interface LogoProps {
  /** Ancho en píxeles; la altura se deriva del aspecto del viewBox. */
  size?: number;
  className?: string;
}

// Sombrero de bruja estilizado con el símbolo ∴ (tres puntos de inferencia
// lógica) emanando de la punta. Únicos hex permitidos fuera de variables CSS.
export default function Logo({ size = 36, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * (420 / 680))}
      viewBox="0 0 680 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Logo de Vocatio"
      className={className}
    >
      {/* ∴ en la punta del sombrero */}
      <circle cx="552" cy="56" r="14" fill="#4F46E5" />
      <circle cx="526" cy="94" r="14" fill="#4F46E5" />
      <circle cx="578" cy="94" r="14" fill="#4F46E5" />

      {/* Cono con punta doblada */}
      <path
        d="M150 352
           C176 245 228 140 312 90
           C350 68 402 56 450 68
           C480 76 502 94 510 118
           C480 106 450 112 430 134
           C413 153 409 178 419 202
           C454 246 482 298 496 352
           Z"
        fill="#1A1A1A"
      />

      {/* Banda */}
      <path
        d="M168 282
           C250 302 390 302 472 282
           L484 318
           C392 340 252 340 158 318
           Z"
        fill="#4F46E5"
      />

      {/* Ala */}
      <ellipse cx="330" cy="350" rx="290" ry="40" fill="#1A1A1A" />
    </svg>
  );
}
