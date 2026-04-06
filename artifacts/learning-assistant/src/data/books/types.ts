export interface BookExercise {
  type: 'mc' | 'tf' | 'fb';
  question: string;
  options?: string[];
  answer: number | string | boolean;
  explanation: string;
}

export interface BookExample {
  problem: string;
  solution: string;
}

export interface BookLesson {
  id: number;
  title: string;
  description: string;
  content: string;
  examples: BookExample[];
  exercises: BookExercise[];
  funFact?: string;
  titleBg?: string;
  titleEs?: string;
  titleEn?: string;
  descriptionBg?: string;
  descriptionEs?: string;
  descriptionEn?: string;
}

export type BookSubject = 'math' | 'bulgarian' | 'english';

export type Language = 'en' | 'bg' | 'es';

export function getLocalizedTitle(lesson: BookLesson, lang: Language): string {
  if (lang === 'bg' && lesson.titleBg) return lesson.titleBg;
  if (lang === 'es' && lesson.titleEs) return lesson.titleEs;
  if (lang === 'en' && lesson.titleEn) return lesson.titleEn;
  return lesson.title;
}

export function getLocalizedDescription(lesson: BookLesson, lang: Language): string {
  if (lang === 'bg' && lesson.descriptionBg) return lesson.descriptionBg;
  if (lang === 'es' && lesson.descriptionEs) return lesson.descriptionEs;
  if (lang === 'en' && lesson.descriptionEn) return lesson.descriptionEn;
  return lesson.description;
}
