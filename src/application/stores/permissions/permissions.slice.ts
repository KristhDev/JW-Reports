import { StateCreator } from 'zustand';

/* Config */
import { notificationsService, deviceImageService, voiceRecorderAdapter } from '@config/di';

/* Interfaces */
import { PermissionsSlice, PermissionsStoreState, PermissionStatus, RequestPermissionsOptions } from './permissions.types';
import { AppStore } from '../store';

/* Initial state */
export const PERMISSIONS_INITIAL_STATE: PermissionsStoreState = {
    isPermissionsRequested: false,
    permissions: {
        camera: 'undetermined',
        mediaLibrary: 'undetermined',
        notifications: 'undetermined',
        recordAudio: 'undetermined',
    }
}

export const createPermissionsSlice: StateCreator<AppStore, [['zustand/immer', never]], [], PermissionsSlice> = (set) => ({
    ...PERMISSIONS_INITIAL_STATE,
    permissions: { ...PERMISSIONS_INITIAL_STATE.permissions },

    setPermission: (key, value) => set(state => {
        state.permissions[key] = value;
    }),

    /* Checks the permissions of the app. */
    checkPermissions: async () => {
        const permissionsPromises = {
            camera: deviceImageService.getCameraPermission,
            mediaLibrary: deviceImageService.getMediaLibraryPermission,
            notifications: notificationsService.getNotificationsPermission,
            recordAudio: voiceRecorderAdapter.getRecordAudioPermission
        }

        const camera = await permissionsPromises.camera();
        const mediaLibrary = await permissionsPromises.mediaLibrary();
        const notifications = await permissionsPromises.notifications();
        const recordAudio = await permissionsPromises.recordAudio();

        set({
            permissions: { camera, mediaLibrary, notifications, recordAudio }
        });
    },

    /* Requests the permissions of the app. */
    requestPermissions: async (options: RequestPermissionsOptions) => {
        const permissionsPromises = {
            camera: deviceImageService.requestCameraPermission,
            mediaLibrary: deviceImageService.requestMediaLibraryPermission,
            notifications: notificationsService.requestNotificationsPermission,
            recordAudio: voiceRecorderAdapter.requestRecordAudioPermission
        }

        let camera: PermissionStatus = 'undetermined';
        let mediaLibrary: PermissionStatus = 'undetermined';
        let notifications: PermissionStatus = 'undetermined';
        let recordAudio: PermissionStatus = 'undetermined';

        if (options.camera) camera = await permissionsPromises.camera();
        if (options.mediaLibrary) mediaLibrary = await permissionsPromises.mediaLibrary();
        if (options.notifications) notifications = await permissionsPromises.notifications();
        if (options.recordAudio) recordAudio = await permissionsPromises.recordAudio();

        set({
            isPermissionsRequested: true,
            permissions: { camera, mediaLibrary, notifications, recordAudio }
        });
    },
});
