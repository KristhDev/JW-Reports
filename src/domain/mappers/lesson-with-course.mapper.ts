import { LessonWithCourseEntity } from '@domain/entities';

import { CourseMapper } from './course.mapper';

import { LessonWithCourseEndpoint } from '@domain/types';

export class LessonWithCourseMapper {
    public static toEntity(
        lessonWithCourseEndpoint: LessonWithCourseEndpoint
    ): LessonWithCourseEntity {
        return {
            id: lessonWithCourseEndpoint.id,
            courseId: lessonWithCourseEndpoint.course_id,
            course: CourseMapper.toEntity(lessonWithCourseEndpoint.courses),
            description: lessonWithCourseEndpoint.description,
            nextLesson: lessonWithCourseEndpoint.next_lesson,
            done: lessonWithCourseEndpoint.done,
            createdAt: lessonWithCourseEndpoint.created_at,
            updatedAt: lessonWithCourseEndpoint.updated_at,
        };
    }
}