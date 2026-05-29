/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lesson {
  id: string;
  domainId: number;
  title: string;
  shortDescription: string;
  emoji: string;
  content: {
    sectionTitle: string;
    paragraphs: string[];
    bullets?: string[];
    tips?: string[];
    conceptChecks?: {
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }[];
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  domainId: number;
  title: string;
  description: string;
  emoji: string;
  questions: QuizQuestion[];
}

export interface UserProgress {
  lessonsRead: string[]; // lessonIds
  quizHighScores: { [quizId: string]: number }; // percentage out of 100
  simulationsCompleted: string[]; // simulationIds
}

export interface DomainMeta {
  id: number;
  title: string;
  description: string;
  color: string; // Tailwind class
  bgColor: string; // Tailwind class
  borderColor: string;
  emoji: string;
}
