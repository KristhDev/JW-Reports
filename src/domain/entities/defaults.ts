import { courseStates } from '@domain/constants';

import { CourseEntity } from './course.entity';
import { LessonEntity } from './lesson.entity';
import { ReturnVisitEntity } from './return-visit.entity';

/* Initial course */
export const INIT_COURSE: CourseEntity = {
    id: '',
    userId: '',
    personName: '',
    personAbout: '',
    personAddress: '',
    publication: '',
    state: courseStates.ACTIVE,
    lastLesson: undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}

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

/* Initial return visit */
export const INIT_RETURN_VISIT: ReturnVisitEntity = {
    id: '',
    userId: '',
    personName: '',
    about: '',
    address: '',
    nextVisit: new Date().toISOString(),
    done: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}
