import { ReturnVisitEntity } from '@domain/entities/return-visit.entity';
import { ReturnVisitFilter } from '@domain/types';
import { Pagination } from '@domain/types';

/**
 * Defining the structure of the ReturnVisitsStoreState object.
 *
 * @property {boolean} hasMoreReturnVisits - This indicates whether there are more return visits to load.
 * @property {boolean} isLastReturnVisitLoading - This indicates whether the last return visit is being loaded.
 * @property {boolean} isReturnVisitsExporting - This indicates whether return visits are being exported.
 * @property {boolean} isReturnVisitsLoading - This indicates whether return visits are being loaded.
 * @property {ReturnVisitEntity} lastReturnVisit - This is the last return visit.
 * @property {boolean} refreshReturnVisits - This indicates whether the return visits should be refreshed.
 * @property {ReturnVisitFilter} returnVisitFilter - This is the filter for return visits.
 * @property {ReturnVisitEntity[]} return visits - This is an array of return visits.
 * @property {Pagination} returnVisitsPagination - This is the pagination for return visits.
 * @property {ReturnVisitEntity} selectedReturnVisit - This is the selected return visits.
 */
export type ReturnVisitsStoreState = {
    returnVisitFilter: ReturnVisitFilter;

    returnVisits: ReturnVisitEntity[];
    returnVisitsPagination: Pagination;

    selectedReturnVisit: ReturnVisitEntity;
    lastReturnVisit: ReturnVisitEntity;

    hasMoreReturnVisits: boolean;
    isLastReturnVisitLoading: boolean;
    isReturnVisitsExporting: boolean;
    isReturnVisitsLoading: boolean;
    refreshReturnVisits: boolean;
}

export type ReturnVisitsStoreActions = {
    clearReturnVisits: () => void;

    setReturnVisitFilter: (returnVisitFilter: ReturnVisitFilter) => void;

    setReturnVisits: (returnVisits: ReturnVisitEntity[]) => void;
    setReturnVisitsPagination: (returnVisitsPagination: Pagination) => void;

    addReturnVisit: (returnVisit: ReturnVisitEntity) => void;
    updateReturnVisit: (returnVisit: ReturnVisitEntity) => void;
    removeReturnVisit: (id: string) => void;

    setSelectedReturnVisit: (returnVisit: ReturnVisitEntity) => void;
    setLastReturnVisit: (returnVisit: ReturnVisitEntity) => void;

    addReturnVisits: (returnVisits: ReturnVisitEntity[]) => void;
    removeReturnVisits: () => void;

    setHasMoreReturnVisits: (hasMoreReturnVisits: boolean) => void;
    setIsLastReturnVisitLoading: (isLastReturnVisitLoading: boolean) => void;
    setIsReturnVisitsExporting: (isReturnVisitsExporting: boolean) => void;
    setIsReturnVisitsLoading: (isReturnVisitsLoading: boolean) => void;
    setRefreshReturnVisits: (refreshReturnVisits: boolean) => void;
}

export type ReturnVisitsSlice = ReturnVisitsStoreState & ReturnVisitsStoreActions;
