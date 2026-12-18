import { StateCreator } from 'zustand';

/* Interfaces */
import { Keyboard, UISlice, UIStoreState } from './ui.types';
import { AppStore } from '../store';

export const INITIAL_KEYBOARD: Keyboard = {
    height: 0,
    isVisible: false
}

export const INITIAL_USER_INTERFACE = {
    oldDatetimePicker: false,
    language: null,
}

export const UI_INITIAL_STATE: UIStoreState = {
    activeFormField: '',
    keyboard: { ...INITIAL_KEYBOARD },
    recordedAudio: '',
    userInterface: { ...INITIAL_USER_INTERFACE },

    isAppReady: false,
    isDataExporting: false,
}

export const createUISlice: StateCreator<
    AppStore,
    [['zustand/immer', never]],
    [],
    UISlice
> = (set, get) => ({
    ...UI_INITIAL_STATE,

    setActiveFormField: (activeFormField) => set({ activeFormField }),
    setKeyboard: (keyboard) => set({ keyboard }),

    setLanguage: (language) => {
        const userInterface = { ...get().userInterface, language }
        set({ userInterface });
    },

    setOldDatetimePicker: (oldDatetimePicker) => {
        const userInterface = { ...get().userInterface, oldDatetimePicker }
        set({ userInterface });
    },

    setRecordedAudio: (recordedAudio) => set({ recordedAudio }),

    setIsAppReady: (isAppReady) => set({ isAppReady }),
    setIsDataExporting: (isDataExporting) => set({ isDataExporting }),
});
