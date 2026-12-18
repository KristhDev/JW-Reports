export type PermissionStatus = 'undetermined' | 'unavailable' | 'blocked' | 'denied' | 'granted';

/**
 * Defining the shape of the PermissionsStoreState object.
 *
 * @property {boolean} isPermissionsRequested - This is a boolean that indicates if the permissions have been requested.
 * @property {Permissions} permissions - The permissions object.
 */
export type PermissionsStoreState = {
    isPermissionsRequested: boolean;
    permissions: Permissions;
}

/**
 * Defining the shape of the state object.
 *
 * @property {PermissionStatus} camera - This is the camera permission status.
 * @property {PermissionStatus} mediaLibrary - This is the media library permission status.
 * @property {PermissionStatus} notifications - This is the notifications permission status.
 * @property {PermissionStatus} recordAudio - This is the media library permission status.
 */
export type Permissions = {
    camera: PermissionStatus;
    mediaLibrary: PermissionStatus;
    notifications: PermissionStatus;
    recordAudio: PermissionStatus;
}

export type RequestPermissionsOptions = {
    camera?: boolean;
    mediaLibrary?: boolean;
    notifications?: boolean;
    recordAudio?: boolean;
}

export type PermissionsStoreActions = {
    setPermission: (key: keyof Permissions, value: PermissionStatus) => void;
    checkPermissions: () => Promise<void>;
    requestPermissions: (options: RequestPermissionsOptions) => Promise<void>;
}

export type PermissionsSlice = PermissionsStoreState & PermissionsStoreActions;
