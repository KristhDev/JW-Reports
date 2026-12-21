import { PreachingReportModel } from '@domain/models';
import { ReturnVisitEntity, CourseWithLessonsEntity } from '@domain/entities';

export interface CoursesTemplateOptions {
    fullName: string;
    courses: CourseWithLessonsEntity[];
}

export interface PreachingsTemplateOptions {
    fullName: string;
    reports: PreachingReportModel[];
}

export interface ReturnVisitsTemplateOptions {
    fullName: string;
    returnVisits: ReturnVisitEntity[];
}