/* Utils */
import { toSqlDateTime } from '@domain/utils';

/* Interfaces */
import { CourseFormValues } from '@domain/types';

export type UpdateCourseDtoValues = CourseFormValues;

export class UpdateCourseDto {
    private constructor(
        public readonly person_name: string,
        public readonly person_about: string,
        public readonly person_address: string,
        public readonly publication: string,
        public readonly updated_at: string
    ) {}

    /**
     * Creates an UpdateCourseDto from the given UpdateCourseDtoValues.
     *
     * @param {UpdateCourseDtoValues} values - The UpdateCourseDtoValues to create the UpdateCourseDto from.
     * @return {UpdateCourseDto} The created UpdateCourseDto.
     */
    public static create(values: UpdateCourseDtoValues): UpdateCourseDto {
        return new UpdateCourseDto(
            values.personName,
            values.personAbout,
            values.personAddress,
            values.publication,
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
            person_name: this.person_name,
            person_about: this.person_about,
            person_address: this.person_address,
            publication: this.publication,
            updated_at: this.updated_at
        };
    }
}