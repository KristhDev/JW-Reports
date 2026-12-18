import { PreachingEntity } from '@domain/entities';

/**
 * Defining the structure of the PreachingStoreState object.
 *
 * @property {boolean} isPreachingsExporting - This indicates if the preachings are being exported.
 * @property {boolean} isPreachingsLoading - This indicates if the preachings are being loaded.
 * @property {PreachingEntity[]} preachings - This is an array of preachings.
 * @property {string} selectedDate - This is the selected date.
 * @property {PreachingEntity} selectedPreaching - This is the selected preaching.
 */
export type PreachingStoreState = {
    preachings: PreachingEntity[];

    selectedDate: string;
    selectedPreaching: PreachingEntity;

    isPreachingsExporting: boolean;
    isPreachingsLoading: boolean;
}

export type PreachingStoreActions = {
    clearPreaching: () => void;

    setPreachings: (preachings: PreachingEntity[]) => void;

    setSelectedDate: (selectedDate: string) => void;
    setSelectedPreaching: (selectedPreaching: PreachingEntity) => void;

    addPreaching: (preaching: PreachingEntity) => void;
    removePreaching: (id: string) => void;
    updatePreaching: (preaching: PreachingEntity) => void;

    setIsPreachingsExporting: (isPreachingsExporting: boolean) => void;
    setIsPreachingsLoading: (isPreachingsLoading: boolean) => void;
}

export type PreachingSlice = PreachingStoreState & PreachingStoreActions;
