import { CreateCourseDto, UpdateCourseDto, UpdateCourseStateDto } from '@domain/dtos';

import { CourseEntity, CourseWithLessonsEntity } from '@domain/entities';

import { CourseFilter } from '@domain/types';
import { CourseFilterItem, PaginateOptions } from '@domain/types';

export abstract class CoursesServiceContract {
    public abstract get coursesFiltersItems(): CourseFilterItem[];
    public abstract create(createCourseDto: CreateCourseDto): Promise<CourseEntity>;
    public abstract delete(id: string, userId: string): Promise<void>;
    public abstract updateState(id: string, userId: string, updateCourseStateDto: UpdateCourseStateDto): Promise<CourseEntity>;
    public abstract paginateByUserId(userId: string, options: PaginateOptions<CourseFilter>): Promise<CourseEntity[]>;
    public abstract getAllByUserId(userId: string): Promise<CourseWithLessonsEntity[]>;
    public abstract getCourseIdsByUserId(userId: string): Promise<string[]>;
    public abstract update(id: string, userId: string, updateCourseDto: UpdateCourseDto): Promise<CourseEntity>;
}
