/* Utils */
import { toDateOnly, toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { PreachingFormValues } from '@domain/types';

export interface CreatePreachingDtoValues extends PreachingFormValues {
    userId: string;
}

export class CreatePreachingDto {
    private constructor(
        public readonly user_id: string,
        public readonly day: string,
        public readonly init_hour: string,
        public readonly final_hour: string
    ) {}

    /**
     * Creates a new preaching and returns the created preaching.
     *
     * @param {CreatePreachingDtoValues} values - The data to create the preaching with.
     * @returns {CreatePreachingDto} A new preaching with the given data.
     */
    public static create(values: CreatePreachingDtoValues): CreatePreachingDto {
        return new CreatePreachingDto(
            values.userId,
            toDateOnly(values.day),
            toSqlDateTime(values.initHour),
            toSqlDateTime(values.finalHour)
        );
    }

    /**
     * Returns the plain object payload to persist in the database.
     *
     * @return {object} The payload with the table column names.
     */
    public toPayload() {
        return {
            user_id: this.user_id,
            day: this.day,
            init_hour: this.init_hour,
            final_hour: this.final_hour
        };
    }
}