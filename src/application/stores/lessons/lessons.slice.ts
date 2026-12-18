import { StateCreator } from 'zustand';

/* Entities */
import { LessonEntity } from '@domain/entities';

/* Interfaces */
import { LessonsSlice, LessonsStoreState } from './lessons.types';

import { INIT_COURSE } from '../courses';
import { SorterUtil } from '@utils';
import { AppStore } from '../store';

/* Initial lesson */
export const INIT_LESSON: LessonEntity = {
    id: '',
    courseId: '',
    description: '',
    nextLesson: new Date().toISOString(),
    done: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
}

/* Initial state */
export const LESSONS_INITIAL_STATE: LessonsStoreState = {
    lessons: [],
    lessonsPagination: { from: 0, to: 9 },

    selectedLesson: { ...INIT_LESSON },
    lastLesson: { ...INIT_LESSON, course: { ...INIT_COURSE } },

    hasMoreLessons: true,
    isLastLessonLoading: false,
    isLessonsLoading: false,
    refreshLessons: false
}

export const createLessonsSlice: StateCreator<
    AppStore,
    [['zustand/immer', never]],
    [],
    LessonsSlice
> = (set, get) => ({
    ...LESSONS_INITIAL_STATE,

    clearLessons: () => set({ ...LESSONS_INITIAL_STATE }),

    setLessons: (lessons) => set({ lessons }),
    setLessonsPagination: (lessonsPagination) => set({ lessonsPagination }),

    setSelectedLesson: (selectedLesson) => set({ selectedLesson }),
    setLastLesson: (lastLesson) => set({ lastLesson }),

    addLessons: (lessons) => set({ lessons: [ ...get().lessons, ...lessons ] }),
    removeLessons: () => set({ lessons: [] }),

    addLesson: (lesson) => {
        const lessonsArr = new Set([ lesson, ...get().lessons ]);
        set({ lessons: SorterUtil.sortLessonsByNextLesson([ ...lessonsArr ]) });
    },

    removeLesson: (id) => set({ lessons: [ ...get().lessons ].filter(l => l.id !== id) }),

    updateLesson: (lesson) => {
        const lessons = [ ...get().lessons ].map(
            l => (l.id === lesson.id)
                ? lesson
                : l
        );

        set({ lessons: SorterUtil.sortLessonsByNextLesson(lessons) });
    },

    setHasMoreLessons: (hasMoreLessons) => set({ hasMoreLessons }),
    setIsLastLessonLoading: (isLastLessonLoading) => set({ isLastLessonLoading }),
    setIsLessonsLoading: (isLessonsLoading) => set({ isLessonsLoading }),
    setRefreshLessons: (refreshLessons) => set({ refreshLessons }),
});
