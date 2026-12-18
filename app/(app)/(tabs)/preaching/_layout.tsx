import { ReactNode, useEffect } from 'react';
import { useUnistyles } from 'react-native-unistyles';
import { Stack } from 'expo-router';

import { useAuth } from '@auth/hooks';
import { useCourses } from '@courses/hooks';
import { useNetwork } from '@shared/hooks';

export default function PreachingLayout(): ReactNode {
    const { colors } = useUnistyles().theme;

    const { isAuthenticated } = useAuth();
    const { loadCourses } = useCourses();
    const { wifi } = useNetwork();

    useEffect(() => {
        if (wifi.hasConnection || isAuthenticated) loadCourses({ filter: 'all' });
    }, []);

    return (
        <Stack
            screenOptions={{
                contentStyle: { backgroundColor: colors.background },
                headerShown: false,
            }}
        >
            <Stack.Screen name="pioner" />
            <Stack.Screen name="publisher" />
        </Stack>
    );
}