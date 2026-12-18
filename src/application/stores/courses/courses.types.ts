/* Entities */
import { CourseEntity, LessonEntity } from '@domain/entities';

/* Types */
import { CourseFilter } from '@courses/interfaces';
import { Pagination } from '@ui/interfaces';

/**
 * Defining the structure of the CoursesStoreState object.
 *
 * @property {CourseFilter} courseFilter - The filter for the courses
 * @property {CourseEntity[]} courses - The courses to be displayed
 * @property {Pagination} coursesPagination - The pagination for the courses
 * @property {boolean} hasMoreCourses - Whether there are more courses to load
 * @property {boolean} isCoursesExporting - Whether the courses are being exported
 * @property {boolean} isCoursesLoading - Whether the courses are being loaded
 * @property {boolean} refreshCourses - Whether the courses should be refreshed
 * @property {CourseEntity} selectedCourse - The selected course
 */
export type CoursesStoreState = {
    courseFilter: CourseFilter;

    courses: CourseEntity[];
    coursesPagination: Pagination;

    selectedCourse: CourseEntity;

    hasMoreCourses: boolean;
    isCoursesExporting: boolean;
    isCoursesLoading: boolean;
    refreshCourses: boolean;
}

export type CoursesStoreActions = {
    clearCourses: () => void;

    setCourseFilter: (courseFilter: CourseFilter) => void;

    setCourses: (courses: CourseEntity[]) => void;
    setCoursesPagination: (coursesPagination: Pagination) => void;

    addCourses: (courses: CourseEntity[]) => void;
    removeCourses: () => void;

    setSelectedCourse: (selectedCourse: CourseEntity) => void;
    setLastLessonInSelectedCourse: (lastLesson: LessonEntity) => void;

    addCourse: (course: CourseEntity) => void;
    removeCourse: (id: string) => void;
    updateCourse: (course: CourseEntity) => void;

    setLastLessonInCourse: (courseId: string, lastLesson: LessonEntity) => void;
    replaceLastLessonInCourse: (lessonId: string, lastLesson: LessonEntity) => void;
    updateLastLessonInCourse: (lastLesson: LessonEntity) => void;

    setHasMoreCourses: (hasMoreCourses: boolean) => void;
    setIsCoursesExporting: (isCoursesExporting: boolean) => void;
    setIsCoursesLoading: (isCoursesLoading: boolean) => void;
    setRefreshCourses: (refreshCourses: boolean) => void;
}

export type CoursesSlice = CoursesStoreState & CoursesStoreActions;
