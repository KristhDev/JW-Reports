/* Utils */
import { toSqlDateTime } from '@domain/utils';

export class CompleteReturnVisitDto {

    private constructor(
        public readonly done: boolean,
        public readonly updated_at: string
    ) {}

    /**
     * Creates a new CompleteReturnVisitDto with the given done status and the current time set as the updated_at date.
     * @param {boolean} done - The done status of the return visit.
     * @returns {CompleteReturnVisitDto} The new CompleteReturnVisitDto.
     */
    public static create(done: boolean): CompleteReturnVisitDto {
        return new CompleteReturnVisitDto(done, toSqlDateTime(new Date()));
    }

    /**
     * Returns the plain object payload to persist in the database.
     *
     * @return {object} The payload with the table column names.
     */
    public toPayload() {
        return {
            done: this.done,
            updated_at: this.updated_at
        };
    }
}