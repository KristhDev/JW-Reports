import { StateCreator } from 'zustand';

/* Entities */
import { INIT_RETURN_VISIT } from '@domain/entities';

export { INIT_RETURN_VISIT };

/* Interfaces */
import { ReturnVisitsSlice, ReturnVisitsStoreState } from './return-visits.types';

import { FilterUtil, SorterUtil } from '@domain/utils';
import { AppStore } from '../store';

/* Initial state */
export const RETURN_VISITS_INITIAL_STATE: ReturnVisitsStoreState = {
    returnVisitFilter: 'all',

    returnVisits: [],
    returnVisitsPagination: { from: 0,to: 9 },

    selectedReturnVisit: { ...INIT_RETURN_VISIT },
    lastReturnVisit: { ...INIT_RETURN_VISIT },

    hasMoreReturnVisits: true,
    isLastReturnVisitLoading: false,
    isReturnVisitsExporting: false,
    isReturnVisitsLoading: false,
    refreshReturnVisits: false
}

export const createReturnVisitsSlice: StateCreator<
    AppStore,
    [['zustand/immer', never]],
    [],
    ReturnVisitsSlice
> = (set, get) => ({
    ...RETURN_VISITS_INITIAL_STATE,

    clearReturnVisits: () => set({ ...RETURN_VISITS_INITIAL_STATE }),

    setReturnVisitFilter: (returnVisitFilter) => set({ returnVisitFilter }),

    setReturnVisits: (returnVisits) => set({ returnVisits: [ ...returnVisits ] }),
    setReturnVisitsPagination: (returnVisitsPagination) => set({ returnVisitsPagination }),

    addReturnVisit: (returnVisit) => {
        const returnVisitsFiltered = FilterUtil.filterReturnVisitsBy([ returnVisit, ...get().returnVisits ], get().returnVisitFilter);
        set({ returnVisits: SorterUtil.sortReturnVisitsByNextVisit(returnVisitsFiltered) });
    },

    updateReturnVisit: (returnVisit) => {
        const updatedReturnVisits = [ ...get().returnVisits ].map(
            r => r.id === returnVisit.id
                ? returnVisit
                : r
        );

        const filteredReturnVisits = FilterUtil.filterReturnVisitsBy(updatedReturnVisits, get().returnVisitFilter);
        set({ returnVisits: filteredReturnVisits })
    },

    removeReturnVisit: (id) => set({ returnVisits: [ ...get().returnVisits.filter(r => r.id !== id) ] }),

    setSelectedReturnVisit: (returnVisit) => set({ selectedReturnVisit: returnVisit }),
    setLastReturnVisit: (returnVisit) => set({ lastReturnVisit: returnVisit }),

    addReturnVisits: (returnVisits) => set({ returnVisits: [ ...get().returnVisits, ...returnVisits ] }),
    removeReturnVisits: () => set({ returnVisits: [] }),

    setHasMoreReturnVisits: (hasMoreReturnVisits) => set({ hasMoreReturnVisits }),
    setIsLastReturnVisitLoading: (isLastReturnVisitLoading) => set({ isLastReturnVisitLoading }),
    setIsReturnVisitsExporting: (isReturnVisitsExporting) => set({ isReturnVisitsExporting }),
    setIsReturnVisitsLoading: (isReturnVisitsLoading) => set({ isReturnVisitsLoading }),
    setRefreshReturnVisits: (refreshReturnVisits) => set({ refreshReturnVisits })
});
