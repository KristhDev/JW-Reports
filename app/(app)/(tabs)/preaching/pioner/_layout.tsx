import { ReactNode, useEffect } from 'react'
import { Redirect, Stack, useRouter } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

/* Config */
import { timeAdapter, toasterAdapter } from '@config/di';

/* Constants */
import { pioners } from '@application/constants/utils';

/* Components */
import { Header, HeaderButtons } from '@ui/components';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { usePreaching } from '@preaching/hooks';
import { useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';
import { Characters } from '@utils';

export default function PionerLayout(): ReactNode {
    const router = useRouter();

    const { colors } = useUnistyles().theme;

    const { user } = useAuth();

    const { selectedDate, selectedPreaching, loadPreachings, setSelectedDate } = usePreaching();
    const { wifi } = useNetwork();
    const { translate } = useTranslation();

    const addOrEditPreachingTitle = translate('navigation.titles.preaching', {
        action: (selectedPreaching.id !== '')
            ? translate('forms.actions.edit')
            : translate('forms.actions.add')
    });

    useEffect(() => {
        setSelectedDate(new Date());
    }, []);

    /**
     * Effect to load preachings of the selected date.
     */
    useEffect(() => {
        if (!wifi.hasConnection) {
            toasterAdapter.showNetworkError();
            return;
        }

        loadPreachings(selectedDate);
    } ,[ selectedDate ]);

    if (user.pioner === pioners.NINGUNO) return (<Redirect href="/(app)/(tabs)/preaching/publisher" />);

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
                options={{
                    header: ({ options }) => (
                        <Header
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                            subtitle={ Characters.capitalize(timeAdapter.format(selectedDate, timeAdapter.formats.MONTH_AND_YEAR)) }
                        >
                            <HeaderButtons
                                logoutButton
                                changeMonthButton
                                settingsButtons
                            />
                        </Header>
                    ),
                    title: translate('navigation.titles.home')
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
                                deleteButton={ selectedPreaching.id !== '' }
                                onPressDeleteButton={ () => router.navigate('/(app)/(tabs)/preaching/pioner/delete-preaching-modal') }
                            />
                        </Header>
                    ),
                    title: addOrEditPreachingTitle
                }}
            />

            <Stack.Screen
                name="report-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="preaching-info-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="delete-preaching-modal"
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