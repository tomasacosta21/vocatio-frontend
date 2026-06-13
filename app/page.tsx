import Link from "next/link";
import Logo from "@/components/Logo";

const FEATURES = [
  {
    titulo: "Entrevista adaptativa",
    desc: "Las preguntas cambian en tiempo real según tus respuestas anteriores.",
  },
  {
    titulo: "Razonamiento explicado",
    desc: "Cada recomendación viene con las reglas lógicas que la justifican.",
  },
  {
    titulo: "Top 5 de carreras",
    desc: "Ranking ordenado por porcentaje de afinidad con tu perfil.",
  },
];

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--white)" }}
    >
      {/* Nav mínima */}
      <nav
        className="flex items-center justify-between px-8 py-6 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <span className="flex items-center gap-2">
          <Logo size={36} />
          <span
            className="text-xl tracking-tight font-display"
            style={{ color: "var(--ink)" }}
          >
            Vocatio
          </span>
        </span>
        <span
          className="text-xs px-3 py-1 rounded-full"
          style={{
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent)",
            fontFamily: "Inter, sans-serif",
            fontWeight: 500,
          }}
        >
          Sistema Experto
        </span>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <Logo size={200} className="mb-10" />

        <p
          className="text-sm font-medium mb-6"
          style={{
            color: "var(--ink-light)",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Orientación vocacional inteligente
        </p>

        <h1
          className="mb-6 max-w-3xl font-display"
          style={{
            color: "var(--ink)",
            lineHeight: 1.1,
            fontSize: "clamp(38px, 6vw, 68px)",
          }}
        >
          Encontrá la carrera
          <br />
          <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
            que tiene sentido
          </span>
          <br />
          para vos.
        </h1>

        <p
          className="text-lg max-w-md mb-12 leading-relaxed"
          style={{
            color: "var(--ink-light)",
            fontFamily: "Inter, sans-serif",
            fontWeight: 300,
          }}
        >
          Respondé una entrevista adaptativa sobre tus intereses y habilidades.
          El sistema razona y te explica cada recomendación.
        </p>

        <div className="flex flex-col items-center gap-3">
          <Link
            href="/wizard"
            className="px-8 py-4 rounded-xl font-medium"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--white)",
              fontFamily: "Inter, sans-serif",
              fontSize: "16px",
              textDecoration: "none",
            }}
          >
            Comenzar orientación →
          </Link>
          <span
            className="text-sm"
            style={{ color: "var(--ink-light)", fontFamily: "Inter, sans-serif" }}
          >
            Entre 8 y 15 preguntas · Adaptado a tus respuestas
          </span>
        </div>
      </section>

      {/* Features */}
      <section
        className="border-t px-8 py-10"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--off-white)" }}
      >
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div key={f.titulo}>
              <div
                className="w-6 h-px mb-3"
                style={{ backgroundColor: "var(--accent)", opacity: 0.5 }}
              />
              <h3
                className="font-medium mb-1"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  color: "var(--ink)",
                }}
              >
                {f.titulo}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "var(--ink-light)",
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 300,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer
        className="px-8 py-4 border-t text-center"
        style={{ borderColor: "var(--border)" }}
      >
        <p
          className="text-xs"
          style={{ color: "var(--ink-light)", fontFamily: "Inter, sans-serif" }}
        >
          Motor de inferencia en{" "}
          <span style={{ color: "var(--accent)", fontWeight: 500 }}>Prolog</span>{" "}
          · Paradigmas de Programación — UNRN
        </p>
      </footer>
    </main>
  );
}
