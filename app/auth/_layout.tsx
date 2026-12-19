import { ReactNode } from 'react';
import { Redirect, Stack } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

/* Modules */
import { useAuth } from '@auth/hooks';

export default function AuthLayout(): ReactNode {
    const { theme, rt } = useUnistyles();

    const { isAuthenticated } = useAuth();

    if (isAuthenticated) return (<Redirect href="/(app)/(tabs)/preaching" />);

    return (
        <Stack
            screenOptions={{
                animation: 'slide_from_right',
                contentStyle: {
                    backgroundColor: theme.colors.contentHeader,
                    paddingTop: rt.insets.top,
                    paddingBottom: rt.insets.bottom
                },
                headerShown: false,
                statusBarAnimation: 'fade',
                statusBarBackgroundColor: theme.colors.contentHeader,
                statusBarStyle: (rt.themeName === 'dark') ? 'light' : 'dark',
            }}
        >
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
            <Stack.Screen name="forgot-password" />
        </Stack>
    );
}