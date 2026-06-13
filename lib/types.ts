export type InterviewStatus = "question" | "finished" | "error";
export type QuestionType = "general" | "especifica";

export interface InterviewQuestion {
  id: string;
  text: string;
  area: string;
  type: QuestionType;
}

export interface ActivatedRule {
  id: string;
  description: string;
  score: number;
}

export interface CareerResult {
  careerId: string;
  careerName: string;
  percentage: number;
  summary: string;
  activatedRules: ActivatedRule[];
}

export interface InterviewProgress {
  answered: number;
  minQuestions: number;
  maxQuestions: number;
}

export interface QuestionResponse {
  status: "question";
  sessionId?: string;
  question: InterviewQuestion;
  // /start puede no enviar progress; el wizard usa un progreso inicial.
  progress?: InterviewProgress;
}

export interface FinishedResponse {
  status: "finished";
  ranking: CareerResult[];
  progress: InterviewProgress;
}

export interface ErrorResponse {
  status: "error";
  message: string;
}

export type InterviewResponse = QuestionResponse | FinishedResponse | ErrorResponse;
