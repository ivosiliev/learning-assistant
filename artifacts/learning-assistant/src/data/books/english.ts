import type { BookLesson } from './types';
import { englishGrade1, englishGrade2, englishGrade3, englishGrade4 } from './english-g1-4';
import { englishGrade5, englishGrade6, englishGrade7, englishGrade8 } from './english-g5-8';
import { englishGrade9, englishGrade10, englishGrade11, englishGrade12 } from './english-g9-12';

export const englishLessonsData: Record<number, BookLesson[]> = {
  1: englishGrade1,
  2: englishGrade2,
  3: englishGrade3,
  4: englishGrade4,
  5: englishGrade5,
  6: englishGrade6,
  7: englishGrade7,
  8: englishGrade8,
  9: englishGrade9,
  10: englishGrade10,
  11: englishGrade11,
  12: englishGrade12,
};
