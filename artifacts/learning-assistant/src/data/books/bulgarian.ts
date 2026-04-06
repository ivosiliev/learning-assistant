import type { BookLesson } from './types';
import { bulgarianGrade1, bulgarianGrade2, bulgarianGrade3, bulgarianGrade4 } from './bulgarian-g1-4';
import { bulgarianGrade5, bulgarianGrade6, bulgarianGrade7, bulgarianGrade8 } from './bulgarian-g5-8';
import { bulgarianGrade9, bulgarianGrade10, bulgarianGrade11, bulgarianGrade12 } from './bulgarian-g9-12';

export const bulgarianLessonsData: Record<number, BookLesson[]> = {
  1: bulgarianGrade1,
  2: bulgarianGrade2,
  3: bulgarianGrade3,
  4: bulgarianGrade4,
  5: bulgarianGrade5,
  6: bulgarianGrade6,
  7: bulgarianGrade7,
  8: bulgarianGrade8,
  9: bulgarianGrade9,
  10: bulgarianGrade10,
  11: bulgarianGrade11,
  12: bulgarianGrade12,
};
