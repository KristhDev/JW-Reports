import { pioners } from '@domain/constants';

import { UserEntity } from '@domain/entities';

import { UserEndpoint } from '@domain/types';

export class UserMapper {
    public static toEntity(userEndpoint: UserEndpoint): UserEntity {
        return {
            id: userEndpoint.id,
            name: userEndpoint.name,
            surname: userEndpoint.surname,
            email: userEndpoint.email,
            pioner: userEndpoint?.pioner ?? pioners.NINGUNO,
            hoursRequirement: userEndpoint.hours_requirement,
            hoursLDC: userEndpoint.hours_ldc,
            createdAt: userEndpoint.created_at,
            updatedAt: userEndpoint.updated_at,
        }
    }
}