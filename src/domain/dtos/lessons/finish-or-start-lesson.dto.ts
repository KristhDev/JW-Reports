/* Utils */
import { toSqlDateTime } from '@domain/utils';

export interface FinishOrStartDtoValues {
    done: boolean;
    nextLesson: Date;
}

export class FinishOrStartLessonDto {
    private constructor(
        public readonly done: boolean,
        public readonly next_lesson: string,
        public readonly updated_at: string
    ) {}

    /**
     * Creates a FinishOrStartLessonDto from the given values.
     *
     * @param {FinishOrStartDtoValues} values - The values to create the FinishOrStartLessonDto from.
     * @return {FinishOrStartLessonDto} The created FinishOrStartLessonDto.
     */
    public static create(values: FinishOrStartDtoValues): FinishOrStartLessonDto {
        return new FinishOrStartLessonDto(
            values.done,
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
            done: this.done,
            next_lesson: this.next_lesson,
            updated_at: this.updated_at
        };
    }
}