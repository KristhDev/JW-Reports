/* Entities */
import { LessonEntity } from './lesson.entity';

/* Types */
import { CourseState } from '@domain/types';

export interface CourseEntity {
    id: string;
    userId: string;
    personName: string;
    personAbout: string;
    personAddress: string;
    publication: string;
    lastLesson?: LessonEntity;
    state: CourseState;
    createdAt: string;
    updatedAt: string;
}