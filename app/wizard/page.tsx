"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  iniciarEntrevista,
  responderPregunta,
  RANKING_STORAGE_KEY,
} from "@/lib/api";
import { InterviewProgress, InterviewQuestion } from "@/lib/types";
import ProgressBar from "@/components/ProgressBar";
import RatingScale from "@/components/RatingScale";
import Logo from "@/components/Logo";

type WizardStatus = "loading" | "question" | "submitting" | "error";

// Duración de la animación de salida (debe coincidir con slideOutLeft en globals.css).
const EXIT_MS = 220;

export default function WizardPage() {
  const router = useRouter();
  const [status, setStatus] = useState<WizardStatus>("loading");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [question, setQuestion] = useState<InterviewQuestion | null>(null);
  const [progress, setProgress] = useState<InterviewProgress | null>(null);
  const [value, setValue] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Animación de transición entre preguntas.
  const [animClass, setAnimClass] = useState("animate-slide-in-right");
  const [animKey, setAnimKey] = useState(0); // al cambiar, remonta el contenedor y reproduce el slide-in
  const transitioningRef = useRef(false); // evita doble submit durante la transición

  const iniciar = useCallback(() => {
    iniciarEntrevista()
      .then((res) => {
        if (!res.sessionId) {
          throw new Error("El backend no devolvió un sessionId");
        }
        setSessionId(res.sessionId);
        setQuestion(res.question);
        setProgress(res.progress ?? null);
        setAnimClass("animate-slide-in-right");
        setAnimKey((k) => k + 1);
        setStatus("question");
      })
      .catch(() => {
        setErrorMessage("No se pudo iniciar la entrevista. Verificá tu conexión e intentá de nuevo.");
        setStatus("error");
      });
  }, []);

  useEffect(() => {
    iniciar();
  }, [iniciar]);

  const reintentar = () => {
    setStatus("loading");
    setValue(null);
    setErrorMessage("");
    iniciar();
  };

  const enviar = async () => {
    if (transitioningRef.current) return;
    if (status !== "question" || value === null || !sessionId || !question) {
      return;
    }

    transitioningRef.current = true;
    setStatus("submitting");
    setAnimClass("animate-slide-out-left"); // la pregunta actual sale hacia la izquierda

    try {
      // Esperamos en paralelo la respuesta del backend y que termine la salida.
      const [res] = await Promise.all([
        responderPregunta(sessionId, question.id, value),
        new Promise((resolve) => setTimeout(resolve, EXIT_MS)),
      ]);

      if (res.status === "question") {
        setQuestion(res.question);
        setProgress(res.progress ?? null);
        setValue(null);
        setAnimClass("animate-slide-in-right"); // la nueva entra desde la derecha
        setAnimKey((k) => k + 1);
        setStatus("question");
        return;
      }

      if (res.status === "finished") {
        sessionStorage.setItem(RANKING_STORAGE_KEY, JSON.stringify(res.ranking));
        router.push("/resultados");
        return;
      }

      setErrorMessage(res.message);
      setStatus("error");
    } catch {
      setErrorMessage("Ocurrió un error al enviar tu respuesta. Intentá de nuevo.");
      setStatus("error");
    } finally {
      transitioningRef.current = false;
    }
  };

  if (status === "loading") {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ backgroundColor: "var(--white)" }}
      >
        <div className="flex flex-col items-center gap-6">
          <div
            className="w-12 h-12 rounded-full border-2 animate-spin"
            style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }}
          />
          <p className="text-lg font-display" style={{ color: "var(--ink)" }}>
            Iniciando entrevista...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--white)" }}>
      {/* Header */}
      <div className="px-6 pt-8 pb-4 max-w-2xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="text-sm transition-opacity hover:opacity-70"
            style={{
              color: "var(--ink-light)",
              fontFamily: "Inter, sans-serif",
              textDecoration: "none",
            }}
          >
            ← Inicio
          </Link>
          <span className="flex items-center gap-2">
            <Logo size={32} />
            <span className="font-display text-lg" style={{ color: "var(--ink)" }}>
              Vocatio
            </span>
          </span>
        </div>

        {progress && question && (
          <ProgressBar progress={progress} area={question.area} />
        )}
      </div>

      <div className="flex-1 px-6 max-w-2xl mx-auto w-full flex flex-col justify-center">
        {status === "error" ? (
          <div
            className="rounded-2xl border p-6 text-center"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--off-white)" }}
          >
            <p
              className="text-sm mb-4"
              style={{ color: "var(--ink)", fontFamily: "Inter, sans-serif" }}
            >
              {errorMessage}
            </p>
            <button
              onClick={reintentar}
              className="px-6 py-3 rounded-xl text-sm font-medium cursor-pointer"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--white)",
                fontFamily: "Inter, sans-serif",
                border: "none",
              }}
            >
              Reintentar
            </button>
          </div>
        ) : (
          question && (
            <>
              {/* Contenedor animado de la pregunta: remonta por animKey para
                  reproducir el slide-in en cada nueva pregunta. */}
              <div key={animKey} className={animClass}>
                <h2
                  className="text-2xl sm:text-3xl mb-10 leading-snug font-display"
                  style={{ color: "var(--ink)" }}
                >
                  {question.text}
                </h2>

                <RatingScale
                  value={value}
                  onChange={setValue}
                  disabled={status === "submitting"}
                />

                <button
                  onClick={enviar}
                  disabled={value === null || status === "submitting"}
                  className="w-full py-4 mt-8 rounded-xl font-medium transition-all duration-200"
                  style={{
                    backgroundColor:
                      value !== null && status !== "submitting"
                        ? "var(--accent)"
                        : "var(--border)",
                    color: "var(--white)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "15px",
                    border: "none",
                    cursor:
                      value !== null && status !== "submitting"
                        ? "pointer"
                        : "not-allowed",
                  }}
                >
                  {status === "submitting" ? "Enviando..." : "Continuar →"}
                </button>
              </div>

              {/* Hilo conductor: línea vertical sutil que conecta una pregunta con la siguiente */}
              <div className="flex justify-center mt-8" aria-hidden="true">
                <div
                  style={{
                    width: 2,
                    height: 56,
                    background:
                      "linear-gradient(to bottom, var(--accent), transparent)",
                    opacity: 0.4,
                  }}
                />
              </div>

              <div className="h-12" />
            </>
          )
        )}
      </div>
    </div>
  );
}
