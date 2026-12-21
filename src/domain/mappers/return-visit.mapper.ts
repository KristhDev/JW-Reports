import { ReturnVisitEntity } from '@domain/entities';

import { ReturnVisitEndpoint } from '@domain/types';

export class ReturnVisitMapper {
    public static toEntity(returnVisitEndpoint: ReturnVisitEndpoint): ReturnVisitEntity {
        return {
            id: returnVisitEndpoint.id,
            userId: returnVisitEndpoint.user_id,
            personName: returnVisitEndpoint.person_name,
            about: returnVisitEndpoint.about,
            address: returnVisitEndpoint.address,
            photo: returnVisitEndpoint?.photo,
            nextVisit: returnVisitEndpoint.next_visit,
            done: returnVisitEndpoint.done,
            createdAt: returnVisitEndpoint.created_at,
            updatedAt: returnVisitEndpoint.updated_at,
        };
    }
}