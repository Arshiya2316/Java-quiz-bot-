
export interface Question {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  topic: string;
  difficulty: 'Easy' | 'Medium';
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  selectedAnswer: 'A' | 'B' | 'C' | 'D' | null;
  showExplanation: boolean;
  isLoading: boolean;
  error: string | null;
}

export enum QuizActionType {
  START_QUIZ,
  SET_QUESTION,
  ANSWER_QUESTION,
  NEXT_QUESTION,
  RESTART_QUIZ,
  SET_LOADING,
  SET_ERROR
}
