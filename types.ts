export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  correctAnswers: string[]; // Array because some questions have multiple answers (A D E)
  explanation: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  totalAnswered: number;
  history: {
    questionId: number;
    isCorrect: boolean;
  }[];
}