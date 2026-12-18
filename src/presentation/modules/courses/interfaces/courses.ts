import type { CourseFilter, CourseFormValues } from '@domain/types';

import { UtilFunctions } from '@shared/interfaces';
import { LoadResourcesOptions } from '@ui/interfaces';

export interface SaveOrUpdateCourseOptions {
    values: CourseFormValues;
    utils?: UtilFunctions;
}

/* Extending the LoadResourcesOptions interface with a new property called filter. */
export interface loadCoursesOptions extends LoadResourcesOptions {
    filter: CourseFilter;
}