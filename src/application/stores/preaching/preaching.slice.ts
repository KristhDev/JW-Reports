import { StateCreator } from 'zustand';

/* Entities */
import { PreachingEntity } from '@domain/entities';

/* Interfaces */
import { AppStore } from '../store';
import { PreachingSlice, PreachingStoreState } from './preaching.types';

/* Utils */
import { SorterUtil } from '@domain/utils';

/* Initial preaching */
export const INIT_PREACHING: PreachingEntity = {
    id: '',
    userId: '',
    day: new Date().toISOString(),
    initHour: new Date().toISOString(),
    finalHour: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}

/* Initial state */
export const PREACHING_INITIAL_STATE: PreachingStoreState = {
    preachings: [],

    selectedDate: new Date().toISOString(),
    selectedPreaching: { ...INIT_PREACHING },

    isPreachingsExporting: false,
    isPreachingsLoading: false
}

export const createPreachingSlice: StateCreator<
    AppStore,
    [['zustand/immer', never]],
    [],
    PreachingSlice
> = (set, get) => ({
    ...PREACHING_INITIAL_STATE,

    clearPreaching: () => set({ ...PREACHING_INITIAL_STATE }),

    setPreachings: (preachings) => set({ preachings }),

    setSelectedDate: (selectedDate) => set({ selectedDate }),
    setSelectedPreaching: (selectedPreaching) => set({ selectedPreaching }),

    addPreaching: (preaching) => {
        const preachings = SorterUtil.sortPreachingsByDay([ ...get().preachings, preaching ]);
        set({ preachings });
    },

    removePreaching: (id) => set({ preachings: [ ...get().preachings ].filter(p => p.id !== id) }),

    updatePreaching: (preaching) => {
        const updatedPreachings = [ ...get().preachings ].map(p =>
            (p.id === preaching.id)
                ? preaching
                : p
        );

        set({ preachings: SorterUtil.sortPreachingsByDay(updatedPreachings) });
    },

    setIsPreachingsExporting: (isPreachingsExporting) => set({ isPreachingsExporting }),
    setIsPreachingsLoading: (isPreachingsLoading) => set({ isPreachingsLoading }),
});
