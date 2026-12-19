import { ReactNode, useEffect } from 'react';
import { Redirect, Stack } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

/* Config */
import { notificationsService } from '@config/di';

/* Constants */
import { themes } from '@domain/constants';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { usePermissions } from '@shared/hooks';

export default function AppLayout(): ReactNode {
    const { theme, rt } = useUnistyles();

    const { isAuthenticated, user } = useAuth();
    const { isPermissionsRequested, checkPermissions, isNotificationsGranted, requestPermissions } = usePermissions();

    /**
     * Effect to check or request permissions.
     */
    useEffect(() => {
        if (isPermissionsRequested) checkPermissions();
        else requestPermissions({ notifications: true });
    }, []);

    /**
     * Effect to listen notifications by user.
     */
    useEffect(() => {
        if (!user.id || !isNotificationsGranted) return;
        notificationsService.listenNotificationsByUser(user.id);
    }, [ user.id, isNotificationsGranted ]);

    if (!isAuthenticated) return (<Redirect href="/auth/login" />);

    return (
        <Stack
            screenOptions={{
                contentStyle: { backgroundColor: theme.colors.background },
                headerShown: false,
                statusBarAnimation: 'fade',
                statusBarBackgroundColor: theme.colors.header,
                statusBarStyle: (rt.themeName === themes.DARK) ? themes.LIGHT : themes.DARK,
            }}
        >
            <Stack.Screen name="(tabs)" />

            <Stack.Screen
                name="settings"
                options={{ animation: 'fade_from_bottom' }}
            />
        </Stack>
    );
}