import type { ReactNode } from 'react';

import { Href, Stack, useRouter } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

/* Components */
import { Header, HeaderButtons } from '@ui/components';

/* Hooks */
import { useReturnVisits } from '@return-visits/hooks';
import { useTranslation } from '@ui/hooks';

export default function ReturnVisitsLayout(): ReactNode {
    const router = useRouter();
    
    const { colors } = useUnistyles().theme;

    const { selectedReturnVisit } = useReturnVisits();
    const { translate } = useTranslation();

    const addOrEditReturnVisitTitleNavigation = translate('navigation.titles.returnVisit', {
        action: (selectedReturnVisit.id !== '')
            ? translate('forms.actions.edit')
            : translate('forms.actions.add')
    });

    const returnVisitDetailTitle = translate('navigation.titles.returnVisitTo', { name: selectedReturnVisit.personName });

    /**
     * Navigate to the route specified by the href parameter.
     *
     * @param {Href} href - The route to navigate to.
     *
     * @return {void} This function does not return anything
     */
    const handleGoTo = (href: Href): void => {
        router.navigate(href);
    }

    return (
        <Stack
            screenOptions={{
                animation: 'ios_from_right',
                contentStyle: { backgroundColor: colors.background },
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colors.header },
                headerTintColor: colors.headerText
            }}
        >
            <Stack.Screen
                name="index"
                options={{ title: translate('navigation.titles.returnVisits') }}
            />

            <Stack.Screen
                name="detail"
                options={{
                    header: ({ options }) => (
                        <Header
                            showBackButton
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                        >
                            <HeaderButtons
                                deleteButton={ true }
                                onPressDeleteButton={ () => handleGoTo('/(app)/(tabs)/return-visits/delete-return-visit-modal') }

                                editButton={ true }
                                onPressEditButton={ () => handleGoTo('/(app)/(tabs)/return-visits/add-or-edit') }
                            />
                        </Header>
                    ),
                    title: returnVisitDetailTitle
                }}
            />

            <Stack.Screen
                name="add-or-edit"
                options={{
                    header: ({ options }) => (
                        <Header
                            showBackButton
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                        >
                            <HeaderButtons
                                deleteButton={ selectedReturnVisit.id !== '' }
                                onPressDeleteButton={ () => handleGoTo('/(app)/(tabs)/return-visits/delete-return-visit-modal') }

                                editButton={ false }
                            />
                        </Header>
                    ),
                    title: addOrEditReturnVisitTitleNavigation
                }}
            />

            <Stack.Screen 
                name="return-visit-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen 
                name="pass-to-course-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen 
                name="delete-return-visit-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />
        </Stack>
    );
}