import { CoursesTemplateOptions } from '@domain/types';

export abstract class PdfCoursesTemplateServiceContract {
    public abstract generate(options: CoursesTemplateOptions): string;
}