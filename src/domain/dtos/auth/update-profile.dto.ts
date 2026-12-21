/* Interfaces */
import { ProfileData } from '@domain/types';
import { Pioner } from '@domain/types';

export class UpdateProfileDto {
    private constructor(
        public readonly name: string,
        public readonly surname: string,
        public readonly pioner: Pioner,
        public readonly hours_requirement: number,
        public readonly hours_ldc: boolean
    ) {}

    /**
     * Creates an UpdateProfileDto from the given ProfileData.
     *
     * @param {ProfileData} values - The ProfileData to create the UpdateProfileDto from.
     * @return {UpdateProfileDto} The created UpdateProfileDto.
     */
    public static create(values: ProfileData): UpdateProfileDto {
        return new UpdateProfileDto(
            values.name,
            values.surname,
            values.pioner,
            values.hoursRequirement,
            values.hoursLDC
        );
    }

    /**
     * Returns the plain object payload to send as user metadata.
     *
     * @return {object} The payload with the user metadata fields.
     */
    public toPayload() {
        return {
            name: this.name,
            surname: this.surname,
            pioner: this.pioner,
            hours_requirement: this.hours_requirement,
            hours_ldc: this.hours_ldc
        };
    }
}