import { StateCreator } from 'zustand';

/* Interfaces */
import { StatusSlice, StatusStoreState } from './status.types';
import { AppStore } from '../store';

/* Initial state */
export const STATUS_INITIAL_STATE: StatusStoreState = {
    code: 200,
    message: ''
}

export const createStatusSlice: StateCreator<AppStore, [['zustand/immer', never]], [], StatusSlice> = (set) => ({
    ...STATUS_INITIAL_STATE,

    clearStatus: () => set({ ...STATUS_INITIAL_STATE }),

    setStatus: (code, message) => set({ code, message }),
});
