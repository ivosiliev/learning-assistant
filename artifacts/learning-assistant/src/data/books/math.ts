import type { BookLesson } from './types';
import { mathGrade1, mathGrade2, mathGrade3, mathGrade4 } from './math-g1-4';
import { mathGrade5, mathGrade6, mathGrade7, mathGrade8 } from './math-g5-8';
import { mathGrade9, mathGrade10, mathGrade11, mathGrade12 } from './math-g9-12';

export const mathLessonsData: Record<number, BookLesson[]> = {
  1: mathGrade1,
  2: mathGrade2,
  3: mathGrade3,
  4: mathGrade4,
  5: mathGrade5,
  6: mathGrade6,
  7: mathGrade7,
  8: mathGrade8,
  9: mathGrade9,
  10: mathGrade10,
  11: mathGrade11,
  12: mathGrade12,
};
