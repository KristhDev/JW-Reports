import { LessonEntity, LessonWithCourseEntity } from '@domain/entities';
import { Pagination } from '@ui/interfaces';

/**
 * Defining the structure of the LessonsStoreState object.
 *
 * @property {boolean} hasMoreLessons - Whether there are more lessons to load
 * @property {boolean} isLastLessonLoading - Whether the last lesson is being loaded
 * @property {boolean} isLessonsLoading - Whether the lessons are being loaded
 * @property {LessonWithCourseEntity} lastLesson - The last lesson of the course
 * @property {LessonEntity[]} lessons - The lessons to be displayed
 * @property {Pagination} lessonsPagination - The pagination for the lessons
 * @property {boolean} refreshLessons - Whether the lessons should be refreshed
 * @property {LessonEntity} selectedLesson - The selected lesson
 */
export type LessonsStoreState = {
    lessons: LessonEntity[];
    lessonsPagination: Pagination;

    selectedLesson: LessonEntity;
    lastLesson: LessonWithCourseEntity;

    hasMoreLessons: boolean;
    isLastLessonLoading: boolean;
    isLessonsLoading: boolean;
    refreshLessons: boolean;
}

export type LessonsStoreActions = {
    clearLessons: () => void;

    setLessons: (lessons: LessonEntity[]) => void;
    setLessonsPagination: (lessonsPagination: Pagination) => void;

    setSelectedLesson: (selectedLesson: LessonEntity) => void;
    setLastLesson: (lastLesson: LessonWithCourseEntity) => void;

    addLessons: (lessons: LessonEntity[]) => void;
    removeLessons: () => void;

    addLesson: (lesson: LessonEntity) => void;
    removeLesson: (id: string) => void;
    updateLesson: (lesson: LessonEntity) => void;

    setHasMoreLessons: (hasMoreLessons: boolean) => void;
    setIsLastLessonLoading: (isLastLessonLoading: boolean) => void;
    setIsLessonsLoading: (isLessonsLoading: boolean) => void;
    setRefreshLessons: (refreshLessons: boolean) => void;
}

export type LessonsSlice = LessonsStoreState & LessonsStoreActions;
