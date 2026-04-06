import type { BookLesson, BookSubject } from './types';
import { mathLessonsData } from './math';
import { bulgarianLessonsData } from './bulgarian';
import { englishLessonsData } from './english';
import { mathTranslations } from './math-translations';
import { bulgarianTranslations } from './bulgarian-translations';

export type { BookLesson, BookSubject, BookExercise, BookExample, Language } from './types';
export { getLocalizedTitle, getLocalizedDescription } from './types';

function applyTranslations(
  lessons: BookLesson[],
  translations: Record<string, Partial<BookLesson>>,
  grade: number
): BookLesson[] {
  return lessons.map(l => {
    const t = translations[`${grade}-${l.id}`];
    return t ? { ...l, ...t } : l;
  });
}

export function getLessons(subject: BookSubject, grade: number): BookLesson[] {
  switch (subject) {
    case 'math':
      return applyTranslations(mathLessonsData[grade] || [], mathTranslations, grade);
    case 'bulgarian':
      return applyTranslations(bulgarianLessonsData[grade] || [], bulgarianTranslations, grade);
    case 'english':
      return englishLessonsData[grade] || [];
    default:
      return [];
  }
}

export function getCompletedLessons(): Set<string> {
  try {
    const stored = localStorage.getItem('elai-book-progress');
    if (stored) return new Set(JSON.parse(stored));
  } catch {}
  return new Set();
}

export function markLessonComplete(subject: BookSubject, grade: number, lessonId: number) {
  const completed = getCompletedLessons();
  completed.add(`${subject}-${grade}-${lessonId}`);
  localStorage.setItem('elai-book-progress', JSON.stringify([...completed]));
}

export function isLessonComplete(subject: BookSubject, grade: number, lessonId: number): boolean {
  return getCompletedLessons().has(`${subject}-${grade}-${lessonId}`);
}
