import { courseStates } from '@domain/constants';
import { CourseEntity, ReturnVisitEntity } from '@domain/entities';

import { CourseFilter, ReturnVisitFilter } from '@domain/types';

export class FilterUtil {
    public static filterCoursesBy(courses: CourseEntity[], filter: CourseFilter): CourseEntity[] {
        const coursesFiltereds = {
            active: () => courses.filter(c => c.state === courseStates.ACTIVE),
            all: () => courses,
            finished: () => courses.filter(c => c.state === courseStates.FINISHED),
            suspended: () => courses.filter(c => c.state === courseStates.SUSPENDED)
        }

        return coursesFiltereds[filter]();
    }

    public static filterReturnVisitsBy(returnVisits: ReturnVisitEntity[], filter: ReturnVisitFilter): ReturnVisitEntity[] {
        const returnVisitsFiltereds = {
            all: () => returnVisits,
            unvisited: () => returnVisits.filter(c => !c.done),
            visited: () => returnVisits.filter(c => c.done),
        }

        return returnVisitsFiltereds[filter]();
    }
}
