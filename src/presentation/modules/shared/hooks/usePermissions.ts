import { AppState, NativeEventSubscription } from 'react-native';

/* DI */
import { notificationsService, deviceImageService, voiceRecorderAdapter, messagesService, toasterAdapter } from '@config/di';

/* Constants */
import { permissionsStatus } from '@application/constants/utils';

/* Stores */
import { Permissions, PermissionStatus, useStore } from '@application/stores';

/**
 * Hook to management permissions of store
 * with state, actions and thunks
 */
const usePermissions = () => {
    const permissionsMessages = messagesService.permissionsMessages;

    const isPermissionsRequested = useStore((state) => state.isPermissionsRequested);
    const permissions = useStore((state) => state.permissions);

    const setPermission = useStore((state) => state.setPermission);
    const checkPermissions = useStore((state) => state.checkPermissions);
    const requestPermissions = useStore((state) => state.requestPermissions);

    const isCameraBlocked = permissions.camera === permissionsStatus.BLOCKED;
    const isCameraDenied = permissions.camera === permissionsStatus.DENIED;
    const isCameraGranted = permissions.camera === permissionsStatus.GRANTED;
    const isCameraUnavailable = permissions.camera === permissionsStatus.UNAVAILABLE;
    const isCameraUndetermined = permissions.camera === permissionsStatus.UNDETERMINED;

    const isMediaLibraryBlocked = permissions.mediaLibrary === permissionsStatus.BLOCKED;
    const isMediaLibraryDenied = permissions.mediaLibrary === permissionsStatus.DENIED;
    const isMediaLibraryGranted = permissions.mediaLibrary === permissionsStatus.GRANTED;
    const isMediaLibraryUndetermined = permissions.mediaLibrary === permissionsStatus.UNDETERMINED;
    const isMediaLibraryUnavailable = permissions.mediaLibrary === permissionsStatus.UNAVAILABLE;

    const isNotificationsBlocked = permissions.notifications === permissionsStatus.BLOCKED;
    const isNotificationsDenied = permissions.notifications === permissionsStatus.DENIED;
    const isNotificationsGranted = permissions.notifications === permissionsStatus.GRANTED;
    const isNotificationsUndetermined = permissions.notifications === permissionsStatus.UNDETERMINED;
    const isNotificationsUnavailable = permissions.notifications === permissionsStatus.UNAVAILABLE;

    const isRecordAudioBlocked = permissions.recordAudio === permissionsStatus.BLOCKED;
    const isRecordAudioDenied = permissions.recordAudio === permissionsStatus.DENIED;
    const isRecordAudioGranted = permissions.recordAudio === permissionsStatus.GRANTED;
    const isRecordAudioUndetermined = permissions.recordAudio === permissionsStatus.UNDETERMINED;
    const isRecordAudioUnavailable = permissions.recordAudio === permissionsStatus.UNAVAILABLE;

    /**
     * It asks for a permission and if the permission is not available it sets a status message.
     *
     * @param {keyof Permissions} permission - keyof Permissions
     * @return {Promise<void>} This function does not return anything.
     */
    const askPermission = async (permission: keyof Permissions): Promise<PermissionStatus> => {
        const askPermissions = {
            camera: deviceImageService.requestCameraPermission,
            mediaLibrary: deviceImageService.requestMediaLibraryPermission,
            notifications: notificationsService.requestNotificationsPermission,
            recordAudio: voiceRecorderAdapter.requestRecordAudioPermission
        }

        const status: PermissionStatus = await askPermissions[permission]();

        const isPermissionUnavailable = status === permissionsStatus.UNAVAILABLE;
        if (isPermissionUnavailable) toasterAdapter.showToast(permissionsMessages.UNSUPPORTED);

        setPermission(permission, status);
        return status;
    }

    /**
     * Listens for changes in the app state and checks the permissions of the app when
     * the app is active.
     *
     * @return {NativeEventSubscription} This function returns a subscription that can be
     * used to remove the listener.
     */
    const listenCheckPermissions = (): NativeEventSubscription => {
        return AppState.addEventListener('change', (state) => {
            if (state !== 'active') return;
            checkPermissions();
        });
    }

    return {
        // State
        isPermissionsRequested,
        permissions,

        // Properties
        isCameraBlocked,
        isCameraDenied,
        isCameraGranted,
        isCameraUnavailable,
        isCameraUndetermined,
        isMediaLibraryBlocked,
        isMediaLibraryDenied,
        isMediaLibraryGranted,
        isMediaLibraryUnavailable,
        isMediaLibraryUndetermined,
        isNotificationsBlocked,
        isNotificationsDenied,
        isNotificationsGranted,
        isNotificationsUnavailable,
        isNotificationsUndetermined,
        isRecordAudioBlocked,
        isRecordAudioDenied,
        isRecordAudioGranted,
        isRecordAudioUnavailable,
        isRecordAudioUndetermined,

        // Functions
        askPermission,
        checkPermissions,
        listenCheckPermissions,
        requestPermissions,
    }
}

export default usePermissions;