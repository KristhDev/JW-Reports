import { ReactNode } from 'react';
import { Tabs } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

/* Components */
import { TabBar } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

export default function MianTabsLayout(): ReactNode {
    const { theme: { colors } } = useUnistyles();

    const { translate } = useTranslation();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                sceneStyle: {
                    backgroundColor: colors.background
                },
                popToTopOnBlur: true,
                tabBarActiveTintColor: colors.button,
                tabBarInactiveTintColor: colors.icon
            }}
            tabBar={ (props) => <TabBar { ...props } /> }
        >
            <Tabs.Screen
                name="preaching"
                options={{ title: translate('navigation.titles.home') }}
            />

            <Tabs.Screen
                name="return-visits"
                options={{ title: translate('navigation.titles.returnVisits') }}
            />

            <Tabs.Screen
                name="courses"
                options={{ title: translate('navigation.titles.courses') }}
            />
        </Tabs>
    );
}