
export interface VocabularyItem {
  french: string;
  dutch: string;
  definition: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  feedback: {
    correct: string;
    incorrectByOption: string[]; // Targeted feedback for each option
  };
  hint: string;
}

export interface StepData {
  id: number;
  title: string;
  type: 'vocab' | 'reading' | 'video' | 'final';
  content?: string;
  questions?: Question[];
  videoUrl?: string;
  audioUrl?: string;
}
