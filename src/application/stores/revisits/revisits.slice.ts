import { StateCreator } from 'zustand';

/* Entities */
import { INIT_REVISIT } from '@domain/entities';

export { INIT_REVISIT };

/* Interfaces */
import { RevisitsSlice, RevisitsStoreState } from './revisits.types';

import { FilterUtil, SorterUtil } from '@domain/utils';
import { AppStore } from '../store';

/* Initial state */
export const REVISITS_INITIAL_STATE: RevisitsStoreState = {
    revisitFilter: 'all',

    revisits: [],
    revisitsPagination: { from: 0,to: 9 },

    selectedRevisit: { ...INIT_REVISIT },
    lastRevisit: { ...INIT_REVISIT },

    hasMoreRevisits: true,
    isLastRevisitLoading: false,
    isRevisitsExporting: false,
    isRevisitsLoading: false,
    refreshRevisits: false
}

export const createRevisitsSlice: StateCreator<
    AppStore,
    [['zustand/immer', never]],
    [],
    RevisitsSlice
> = (set, get) => ({
    ...REVISITS_INITIAL_STATE,

    clearRevisits: () => set({ ...REVISITS_INITIAL_STATE }),

    setRevisitFilter: (revisitFilter) => set({ revisitFilter }),

    setRevisits: (revisits) => set({ revisits: [ ...revisits ] }),
    setRevisitsPagination: (revisitsPagination) => set({ revisitsPagination }),

    addRevisit: (revisit) => {
        const revisitsFiltered = FilterUtil.filterRevisitsBy([ revisit, ...get().revisits ], get().revisitFilter);
        set({ revisits: SorterUtil.sortRevisitsByNextVisit(revisitsFiltered) });
    },

    updateRevisit: (revisit) => {
        const updatedRevisits = [ ...get().revisits ].map(
            r => r.id === revisit.id
                ? revisit
                : r
        );

        const filteredRevisits = FilterUtil.filterRevisitsBy(updatedRevisits, get().revisitFilter);
        set({ revisits: filteredRevisits })
    },

    removeRevisit: (id) => set({ revisits: [ ...get().revisits.filter(r => r.id !== id) ] }),

    setSelectedRevisit: (revisit) => set({ selectedRevisit: revisit }),
    setLastRevisit: (revisit) => set({ lastRevisit: revisit }),

    addRevisits: (revisits) => set({ revisits: [ ...get().revisits, ...revisits ] }),
    removeRevisits: () => set({ revisits: [] }),

    setHasMoreRevisits: (hasMoreRevisits) => set({ hasMoreRevisits }),
    setIsLastRevisitLoading: (isLastRevisitLoading) => set({ isLastRevisitLoading }),
    setIsRevisitsExporting: (isRevisitsExporting) => set({ isRevisitsExporting }),
    setIsRevisitsLoading: (isRevisitsLoading) => set({ isRevisitsLoading }),
    setRefreshRevisits: (refreshRevisits) => set({ refreshRevisits })
});
