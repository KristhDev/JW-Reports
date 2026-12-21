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
}