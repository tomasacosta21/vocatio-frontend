"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CareerResult } from "@/lib/types";
import { RANKING_STORAGE_KEY } from "@/lib/api";
import CareerResultCard from "@/components/CareerResultCard";
import Logo from "@/components/Logo";

export default function ResultadosPage() {
  const router = useRouter();
  const [ranking, setRanking] = useState<CareerResult[] | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem(RANKING_STORAGE_KEY);
    let parsed: CareerResult[] | null = null;
    if (stored) {
      try {
        parsed = JSON.parse(stored);
      } catch {
        parsed = null;
      }
    }
    if (!parsed || parsed.length === 0) {
      router.replace("/wizard");
      return;
    }
    const data = parsed;
    const frame = requestAnimationFrame(() => setRanking(data));
    return () => cancelAnimationFrame(frame);
  }, [router]);

  const reiniciar = () => {
    sessionStorage.removeItem(RANKING_STORAGE_KEY);
    router.push("/wizard");
  };

  if (!ranking || ranking.length === 0) return null;

  const afinidadesSimilares =
    ranking.length >= 2 && ranking[0].percentage - ranking[1].percentage < 5;

  const [principal, ...resto] = ranking;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--off-white)" }}>
      {/* Header */}
      <div
        className="px-6 py-5 border-b"
        style={{ backgroundColor: "var(--white)", borderColor: "var(--border)" }}
      >
        <div className="max-w-2xl mx-auto flex items-center gap-2">
          <Logo size={34} />
          <span className="font-display text-xl" style={{ color: "var(--ink)" }}>
            Vocatio
          </span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1
          className="text-4xl mb-3 font-display"
          style={{ color: "var(--ink)", lineHeight: 1.15 }}
        >
          Carreras recomendadas para vos
        </h1>
        <p
          className="text-sm leading-relaxed mb-8"
          style={{
            color: "var(--ink-light)",
            fontFamily: "Inter, sans-serif",
            fontWeight: 300,
          }}
        >
          Estas son las opciones con mayor afinidad según tus respuestas. Este
          resultado es orientativo, no un diagnóstico definitivo.
        </p>

        {afinidadesSimilares && (
          <div
            className="rounded-xl px-4 py-3 mb-8 text-sm"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Las primeras opciones tienen afinidades similares. Conviene revisar
            más de una alternativa.
          </div>
        )}

        <div className="mb-4">
          <CareerResultCard result={principal} rank={1} />
        </div>

        <div className="flex flex-col gap-4">
          {resto.map((result, i) => (
            <CareerResultCard key={result.careerId} result={result} rank={i + 2} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={reiniciar}
            className="px-8 py-4 rounded-xl text-sm font-medium cursor-pointer"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--white)",
              fontFamily: "Inter, sans-serif",
              border: "none",
            }}
          >
            Hacer la entrevista de nuevo
          </button>
        </div>

        <p
          className="text-xs text-center mt-8"
          style={{ color: "var(--ink-light)", fontFamily: "Inter, sans-serif" }}
        >
          Resultados generados por un motor de inferencia en Prolog · Sistema
          Experto — Paradigmas de Programación
        </p>
      </div>
    </div>
  );
}
