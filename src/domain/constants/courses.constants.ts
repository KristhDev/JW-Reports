import type { CourseFilter } from '../types';

export const coursesFilters: Record<Uppercase<CourseFilter>, CourseFilter> = {
    ACTIVE: 'active',
    ALL: 'all',
    FINISHED: 'finished',
    SUSPENDED: 'suspended',
}

export const courseStates = {
    ACTIVE: 'active',
    FINISHED: 'finished',
    SUSPENDED: 'suspended'
} as const