/* Utils */
import { toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { ReturnVisitFormValues } from '@domain/types';

export interface UpdateReturnVisitDtoValues extends ReturnVisitFormValues {
    photo?: string;
}

export class UpdateReturnVisitDto {
    private constructor(
        public readonly person_name: string,
        public readonly about: string,
        public readonly address: string,
        public readonly next_visit: string,
        public readonly photo: string | null,
        public readonly updated_at: string,
    ) {}

    /**
     * Creates an UpdateReturnVisitDto from the given UpdateReturnVisitDtoValues.
     *
     * @param {UpdateReturnVisitDtoValues} values - The values to create the UpdateReturnVisitDto from.
     * @return {UpdateReturnVisitDto} The created UpdateReturnVisitDto.
     */
    public static create(values: UpdateReturnVisitDtoValues): UpdateReturnVisitDto {
        return new UpdateReturnVisitDto(
            values.personName,
            values.about,
            values.address,
            toSqlDateTime(values.nextVisit),
            values?.photo || null,
            toSqlDateTime(new Date()),
        );
    }
}