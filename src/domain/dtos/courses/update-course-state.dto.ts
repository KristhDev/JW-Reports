/* Utils */
import { toSqlDateTime } from '@domain/utils';

/* Types */
import { CourseState } from '@domain/types';

export class UpdateCourseStateDto {
    private constructor(
        public readonly state: CourseState,
        public readonly updated_at: string
    ) {}

    /**
     * Creates a new UpdateCourseStateDto with the given state and a
     * current timestamp as the updated_at value.
     *
     * @param {CourseState} state - The state to set for the course.
     * @returns {UpdateCourseStateDto} - The newly created dto.
     */
    public static create(state: CourseState): UpdateCourseStateDto {
        return new UpdateCourseStateDto(
            state,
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
            state: this.state,
            updated_at: this.updated_at
        };
    }
}
