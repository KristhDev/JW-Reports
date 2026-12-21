/* Utils */
import { toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { ReturnVisitFormValues } from '@domain/types';

export interface CreateReturnVisitDtoValues extends ReturnVisitFormValues {
    userId: string;
    photo?: string | null;
}

export class CreateReturnVisitDto {
    private constructor(
        public readonly user_id: string,
        public readonly person_name: string,
        public readonly about: string,
        public readonly address: string,
        public readonly next_visit: string,
        public readonly photo?: string | null
    ) {}

    public static create(values: CreateReturnVisitDtoValues): CreateReturnVisitDto {
        return new CreateReturnVisitDto(
            values.userId,
            values.personName,
            values.about,
            values.address,
            toSqlDateTime(values.nextVisit),
            values?.photo || null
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
            person_name: this.person_name,
            about: this.about,
            address: this.address,
            next_visit: this.next_visit,
            photo: this.photo ?? null
        };
    }
}