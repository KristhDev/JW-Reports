/* Interfaces */
import { CourseFormValues } from '@domain/types';

export interface CreateCourseDtoValues extends CourseFormValues {
    userId: string;
}

export class CreateCourseDto {
    private constructor(
        public readonly user_id: string,
        public readonly person_name: string,
        public readonly person_about: string,
        public readonly person_address: string,
        public readonly publication: string
    ) {}

    /**
     * Creates a CreateCourseDto from the given CreateValues.
     *
     * @param {CreateCourseDtoValues} values - The CreateValues to create the CreateCourseDto from.
     * @return {CreateCourseDto} The created CreateCourseDto.
     */
    public static create(values: CreateCourseDtoValues): CreateCourseDto {
        return new CreateCourseDto(
            values.userId,
            values.personName,
            values.personAbout,
            values.personAddress,
            values.publication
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
            person_about: this.person_about,
            person_address: this.person_address,
            publication: this.publication
        };
    }
}