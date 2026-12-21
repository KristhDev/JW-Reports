import { ReturnVisitEntity } from '@domain/entities';

/* Defining the props that the component will receive. */
export interface ReturnVisitCardProps {
    onDelete: () => void;
    onNavigateDetail: () => void;
    onNavigateEdit: () => void;
    onPass: () => void;
    onReturnVisit: () => void;
    returnVisit: ReturnVisitEntity;
}