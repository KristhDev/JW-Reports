import { AuthPlaceholders, CoursesPlaceholders, LessonsPlaceholders, PreachingPlaceholders, ReturnVisitsPlaceholders } from '@domain/types';

export abstract class PlaceholdersServiceContract {
    public abstract get authPlaceholders(): AuthPlaceholders;
    public abstract get coursesPlaceholders(): CoursesPlaceholders;
    public abstract get lessonsPlaceholders(): LessonsPlaceholders;
    public abstract get preachingPlaceholders(): PreachingPlaceholders;
    public abstract get returnVisitsPlaceholders(): ReturnVisitsPlaceholders;
}