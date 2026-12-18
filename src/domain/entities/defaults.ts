import { CourseEntity } from './course.entity';
import { LessonEntity } from './lesson.entity';
import { RevisitEntity } from './revisit.entity';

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

/* Initial revisit */
export const INIT_REVISIT: RevisitEntity = {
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
