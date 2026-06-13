import { InterviewResponse, QuestionResponse } from "./types";

// Clave usada únicamente para pasar el ranking de /wizard a /resultados.
export const RANKING_STORAGE_KEY = "vocatio:ranking";

// ─────────────────────────────────────────────────────────────────────────────
// Capa de API real contra el backend Spring Boot + Prolog.
//
//   iniciarEntrevista:  POST /api/interview/start
//   responderPregunta:  POST /api/interview/{sessionId}/answer
//                       Body: { questionId, value }
//
// Las llamadas son a rutas relativas (/api/...). Next.js las reenvía al backend
// vía el proxy de rewrites (ver next.config.ts), evitando CORS.
//
// El frontend no decide qué pregunta sigue ni calcula afinidades: toda la
// inteligencia vive en el motor Prolog detrás de Spring Boot.
// ─────────────────────────────────────────────────────────────────────────────

const API_BASE = "/api/interview";

// El backend reporta errores con el formato ProblemDetail de Spring
// ({ title, detail, status, ... }). Extraemos un mensaje legible.
async function mensajeDeError(res: Response): Promise<string> {
  try {
    const body = await res.json();
    return body?.detail || body?.message || body?.title || `Error ${res.status}`;
  } catch {
    return `Error ${res.status}`;
  }
}

export async function iniciarEntrevista(): Promise<QuestionResponse> {
  const res = await fetch(`${API_BASE}/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(await mensajeDeError(res));
  }

  return res.json();
}

export async function responderPregunta(
  sessionId: string,
  questionId: string,
  value: number
): Promise<InterviewResponse> {
  const res = await fetch(`${API_BASE}/${sessionId}/answer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ questionId, value }),
  });

  if (!res.ok) {
    // Sesión expirada, valor inválido, error del motor experto, etc.
    // Lo mapeamos al estado "error" que ya maneja el wizard.
    return { status: "error", message: await mensajeDeError(res) };
  }

  return res.json();
}
