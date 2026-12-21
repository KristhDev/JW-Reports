/* Entities */
import { LessonEntity } from './lesson.entity';

/* Types */
import { CourseState } from '@domain/types';

export interface CourseWithLessonsEntity {
    id: string;
    userId: string;
    personName: string;
    personAbout: string;
    personAddress: string;
    publication: string;
    state: CourseState;
    lessons: LessonEntity[];
    createdAt: string;
    updatedAt: string;
}