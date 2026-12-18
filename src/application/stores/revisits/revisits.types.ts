import { RevisitEntity } from '@domain/entities/revisit.entity';
import { RevisitFilter } from '@revisits/interfaces';
import { Pagination } from '@ui/interfaces';

/**
 * Defining the structure of the RevisitsStoreState object.
 *
 * @property {boolean} hasMoreRevisits - This indicates whether there are more revisits to load.
 * @property {boolean} isLastRevisitLoading - This indicates whether the last revisit is being loaded.
 * @property {boolean} isRevisitsExporting - This indicates whether revisits are being exported.
 * @property {boolean} isRevisitsLoading - This indicates whether revisits are being loaded.
 * @property {RevisitEntity} lastRevisit - This is the last revisit.
 * @property {boolean} refreshRevisits - This indicates whether the revisits should be refreshed.
 * @property {RevisitFilter} revisitFilter - This is the filter for revisits.
 * @property {RevisitEntity[]} revisits - This is an array of revisits.
 * @property {Pagination} revisitsPagination - This is the pagination for revisits.
 * @property {RevisitEntity} selectedRevisit - This is the selected revisits.
 */
export type RevisitsStoreState = {
    revisitFilter: RevisitFilter;

    revisits: RevisitEntity[];
    revisitsPagination: Pagination;

    selectedRevisit: RevisitEntity;
    lastRevisit: RevisitEntity;

    hasMoreRevisits: boolean;
    isLastRevisitLoading: boolean;
    isRevisitsExporting: boolean;
    isRevisitsLoading: boolean;
    refreshRevisits: boolean;
}

export type RevisitsStoreActions = {
    clearRevisits: () => void;

    setRevisitFilter: (revisitFilter: RevisitFilter) => void;

    setRevisits: (revisits: RevisitEntity[]) => void;
    setRevisitsPagination: (revisitsPagination: Pagination) => void;

    addRevisit: (revisit: RevisitEntity) => void;
    updateRevisit: (revisit: RevisitEntity) => void;
    removeRevisit: (id: string) => void;

    setSelectedRevisit: (revisit: RevisitEntity) => void;
    setLastRevisit: (revisit: RevisitEntity) => void;

    addRevisits: (revisits: RevisitEntity[]) => void;
    removeRevisits: () => void;

    setHasMoreRevisits: (hasMoreRevisits: boolean) => void;
    setIsLastRevisitLoading: (isLastRevisitLoading: boolean) => void;
    setIsRevisitsExporting: (isRevisitsExporting: boolean) => void;
    setIsRevisitsLoading: (isRevisitsLoading: boolean) => void;
    setRefreshRevisits: (refreshRevisits: boolean) => void;
}

export type RevisitsSlice = RevisitsStoreState & RevisitsStoreActions;
