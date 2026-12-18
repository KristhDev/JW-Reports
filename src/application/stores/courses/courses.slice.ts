import { StateCreator } from 'zustand';

/* Entities */
import { CourseEntity } from '@domain/entities';

/* Interfaces */
import { CoursesSlice, CoursesStoreState } from './courses.types';
import { AppStore } from '../store';

import { FilterUtil, SorterUtil } from '@utils';

/* Initial course */
export const INIT_COURSE: CourseEntity = {
    id: '',
    userId: '',
    personName: '',
    personAbout: '',
    personAddress: '',
    publication: '',
    lastLesson: undefined,
    suspended: false,
    finished: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}

/* Initial state */
export const COURSES_INITIAL_STATE: CoursesStoreState = {
    courseFilter: 'all',

    courses: [],
    coursesPagination: { from: 0, to: 9 },

    selectedCourse: { ...INIT_COURSE },

    hasMoreCourses: true,
    isCoursesExporting: false,
    isCoursesLoading: false,
    refreshCourses: false
}

export const createCoursesSlice: StateCreator<
    AppStore,
    [['zustand/immer', never]],
    [],
    CoursesSlice
> = (set, get) => ({
    ...COURSES_INITIAL_STATE,

    clearCourses: () => set({ ...COURSES_INITIAL_STATE }),

    setCourseFilter: (courseFilter) => set({ courseFilter }),

    setCourses: (courses) => set({ courses: [ ...courses ] }),
    setCoursesPagination: (coursesPagination) => set({ coursesPagination }),

    addCourses: (courses) => set({ courses: [ ...get().courses, ...courses ] }),
    removeCourses: () => set({ courses: [] }),

    setSelectedCourse: (selectedCourse) => set({ selectedCourse }),
    setLastLessonInSelectedCourse: (lastLesson) => set({ selectedCourse: { ...get().selectedCourse, lastLesson } }),

    addCourse: (course) => set({ courses: SorterUtil.sortCoursesByCreatedAt([ course, ...get().courses ]) }),
    removeCourse: (id) => set({ courses: get().courses.filter(r => r.id !== id) }),

    updateCourse: (course) => {
        const courses = [ ...get().courses ].map(c =>
            (c.id === course.id)
                ? { ...course, lastLesson: c.lastLesson }
                : c
        );

        const filteredCourses = FilterUtil.filterCoursesBy(courses, get().courseFilter);
        set({ courses: SorterUtil.sortCoursesByCreatedAt(filteredCourses) });
    },

    setLastLessonInCourse: (courseId, lastLesson) => {
        const courses = get().courses.map(c => c.id === courseId ? { ...c, lastLesson } : c);
        set({ courses });
    },

    replaceLastLessonInCourse: (lessonId, lastLesson) => {
        const courses = [ ...get().courses ].map(course =>
            course.lastLesson && course.lastLesson.id === lessonId
                ? { ...course, lastLesson }
                : course
        );

        set({ courses });
    },

    updateLastLessonInCourse: (lastLesson) => {
        const courses = [ ...get().courses ].map(course =>
            course.lastLesson && course.id === lastLesson.courseId
                ? { ...course, lastLesson }
                : course
        );

        set({ courses });
    },

    setHasMoreCourses: (hasMoreCourses) => set({ hasMoreCourses }),
    setIsCoursesExporting: (isCoursesExporting) => set({ isCoursesExporting }),
    setIsCoursesLoading: (isCoursesLoading) => set({ isCoursesLoading }),
    setRefreshCourses: (refreshCourses) => set({ refreshCourses })
});
