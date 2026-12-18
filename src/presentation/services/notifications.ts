/* Config */
import { env } from '@config/env';

/* Constants */
import { permissionsStatus } from '@domain/constants';

/* Features */
import { PermissionStatus } from '@application/stores';

/* Contracts */
import { NotificationsServiceContract } from '@domain/contracts/services';

type OneSignalModule = typeof import('react-native-onesignal');

// Lazy require: react-native-onesignal calls TurboModuleRegistry.getEnforcing at
// module scope, which crashes when Metro evaluates modules in the Node SSR
// bundle during `expo export:embed` (EAS Build).
const getOneSignal = (): OneSignalModule =>
    require('react-native-onesignal') as OneSignalModule;

export class NotificationsService extends NotificationsServiceContract {
    /**
     * Closes the OneSignal SDK and logs out the current user.
     *
     * @return {void} This function does not return anything.
     */
    public close(): void {
        getOneSignal().OneSignal.logout();
    }

    /**
     * Gets the current permission status for the notifications permission.
     *
     * @returns {Promise<PermissionStatus>} A promise that resolves with the current permission status for the notifications permission.
     */
    public async getNotificationsPermission(): Promise<PermissionStatus> {
        const result = await getOneSignal().OneSignal.Notifications.getPermissionAsync();
        return (result) ? permissionsStatus.GRANTED : permissionsStatus.DENIED;
    }

    /**
     * Listens for notifications by the specified user.
     *
     * @param {string} userId - The ID of the user to listen for notifications for.
     * @return {void} This function does not return anything.
     */
    public listenNotificationsByUser(userId: string): void {
        getOneSignal().OneSignal.login(userId);
    }

    /**
     * Mounts the OneSignal SDK and requests permission for notifications.
     *
     * @return {void} This function does not return anything.
     */
    public mount(): void {
        const { LogLevel, OneSignal } = getOneSignal();
        OneSignal.Debug.setLogLevel(LogLevel.Verbose);
        OneSignal.initialize(env.ONESIGNAL_APP_ID!);
    }

    /**
     * Requests permission for notifications from the user.
     *
     * This method uses the OneSignal SDK to prompt the user for notifications permission.
     * It returns a promise that resolves with the permission status, which can be either 'granted' or 'denied'.
     *
     * @returns {Promise<PermissionStatus>} A promise that resolves with the current notifications permission status.
     */
    public async requestNotificationsPermission(): Promise<PermissionStatus> {
        const result = await getOneSignal().OneSignal.Notifications.requestPermission(true);
        return (result) ? permissionsStatus.GRANTED : permissionsStatus.DENIED;
    }
}
