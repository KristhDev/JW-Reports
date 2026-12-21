/* Utils */
import { toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { LessonFormValues } from '@domain/types';

export interface CreateLessonDtoValues extends LessonFormValues {
    courseId: string;
}

export class CreateLessonDto {
    private constructor(
        public readonly course_id: string,
        public readonly description: string,
        public readonly next_lesson: string
    ) {}

    /**
     * Creates a CreateLessonDto from the given CreateLessonDtoValues.
     *
     * @param {CreateLessonDtoValues} values - The values to create the CreateLessonDto from.
     * @return {CreateLessonDto} The created CreateLessonDto.
     */
    public static create(values: CreateLessonDtoValues): CreateLessonDto {
        return new CreateLessonDto(
            values.courseId,
            values.description,
            toSqlDateTime(values.nextLesson)
        );
    }

    /**
     * Returns the plain object payload to persist in the database.
     *
     * @return {object} The payload with the table column names.
     */
    public toPayload() {
        return {
            course_id: this.course_id,
            description: this.description,
            next_lesson: this.next_lesson
        };
    }
}