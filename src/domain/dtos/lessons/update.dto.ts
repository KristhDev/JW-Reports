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
}