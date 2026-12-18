/* Utils */
import { toDateOnly, toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { PreachingFormValues } from '@domain/types';

export type UpdatePreachingDtoValues = PreachingFormValues;

export class UpdatePreachingDto {

    private constructor(
        public readonly day: string,
        public readonly init_hour: string,
        public readonly final_hour: string,
        public readonly updated_at: string
    ) {}

    /**
     * Creates an UpdatePreachingDto from the given UpdatePreachingDtoValues.
     *
     * @param {UpdatePreachingDtoValues} values - The values to create the UpdatePreachingDto from.
     * @return {UpdatePreachingDto} The created UpdatePreachingDto.
     */
    public static create(values: UpdatePreachingDtoValues): UpdatePreachingDto {
        return new UpdatePreachingDto(
            toDateOnly(values.day),
            toSqlDateTime(values.initHour),
            toSqlDateTime(values.finalHour),
            toSqlDateTime(new Date())
        );
    }
}