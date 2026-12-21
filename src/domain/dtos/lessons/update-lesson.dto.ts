/* Utils */
import { toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { LessonFormValues } from '@domain/types';

export type UpdateLessonDtoValues = LessonFormValues;

export class UpdateLessonDto {

    private constructor(
        public readonly description: string,
        public readonly next_lesson: string,
        public readonly updated_at: string
    ) {}

    /**
     * Creates an UpdateLessonDto from the given UpdateLessonDtoValues.
     *
     * @param {UpdateLessonDtoValues} values - The values to create the UpdateLessonDto from.
     * @return {UpdateLessonDto} The created UpdateLessonDto.
     */
    public static create(values: UpdateLessonDtoValues): UpdateLessonDto {
        return new UpdateLessonDto(
            values.description,
            toSqlDateTime(values.nextLesson),
            toSqlDateTime(new Date())
        );
    }

    /**
     * Returns the plain object payload to persist in the database.
     *
     * @return {object} The payload with the table column names.
     */
    public toPayload() {
        return {
            description: this.description,
            next_lesson: this.next_lesson,
            updated_at: this.updated_at
        };
    }
}