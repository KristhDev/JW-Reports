import { Languages } from '@infrastructure/interfaces';

export type UserInterface = {
    oldDatetimePicker: boolean;
    language: Languages | null;
}

export type Keyboard = {
    height: number;
    isVisible: boolean;
}

export type UIStoreState = {
    activeFormField: string;
    keyboard: Keyboard;
    recordedAudio: string;
    userInterface: UserInterface;

    isAppReady: boolean;
    isDataExporting: boolean;
}

export type UIStoreActions = {
    setActiveFormField: (activeFormField: string) => void;
    setKeyboard: (keyboard: Keyboard) => void;
    setLanguage: (language: Languages) => void;
    setOldDatetimePicker: (oldDatetimePicker: boolean) => void;
    setRecordedAudio: (recordedAudio: string) => void;

    setIsAppReady: (isAppReady: boolean) => void;
    setIsDataExporting: (isDataExporting: boolean) => void;
}

export type UISlice = UIStoreState & UIStoreActions;
