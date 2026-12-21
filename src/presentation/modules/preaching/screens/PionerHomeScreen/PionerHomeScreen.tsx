import { ReactNode, useState } from 'react';
import { ActivityIndicator, ScrollView, useWindowDimensions, RefreshControl } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Features */
import { INIT_PREACHING } from '@application/stores';

/* Components */
import { PreachingTable } from '../../components';
import { Fab, InfoText, Title } from '@ui/components';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { usePreaching } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This screen is in charge of grouping the components to list the preaching days by
 * selectedDate, in addition to being the main screen that is shown to the
 * authenticated user.
 *
 * @return {ReactNode} rendered component to show list of preaching days
 */
const PionerHomeScreen = (): ReactNode => {
    const [ isRefreshing, setIsRefreshing ] = useState<boolean>(false);
    const { height } = useWindowDimensions();

    const router = useRouter();

    const { user } = useAuth();
    const { selectedDate, preachings, isPreachingsLoading, setSelectedPreaching, loadPreachings } = usePreaching();
    const { translate } = useTranslation();

    const month = timeAdapter.format(selectedDate, timeAdapter.formats.MONTH_NAME).toUpperCase();
    const currentMonth = timeAdapter.format(new Date(), timeAdapter.formats.MONTH_NAME).toUpperCase();
    const year = timeAdapter.getYearOfDate(selectedDate);

    const title = translate('screens.preaching.titles.report', { month, year });

    /**
     * I'm trying to set the state of the selectedPreaching object to the INIT_PREACHING object, but I
     * want to change the day, init_hour and final_hour properties to the current date
     *
     * @return {void} This function does not return anything
     */
    const handleNavigate = (): void => {
        setSelectedPreaching({
            ...INIT_PREACHING,
            day: new Date().toString(),
            initHour: new Date().toString(),
            finalHour: new Date().toString()
        });

        router.navigate('/(app)/(tabs)/preaching/pioner/add-or-edit');
    }

    /**
     * When the user swipes down to refresh, load the preachings for the selected date and set the
     * refreshing state to false.
     *
     * @return {void} This function does not return anything
     */
    const handleRefreshing = (): void => {
        loadPreachings(selectedDate);
        setIsRefreshing(false);
    }

    return (
        <>
            <ScrollView
                contentContainerStyle={ themeStyles.homeScrollContent }
                refreshControl={
                    <RefreshControl
                        colors={[ '#000' ]}
                        onRefresh={ handleRefreshing }
                        refreshing={ isRefreshing }
                    />
                }
                style={{ flex: 1 }}
            >
                <Title
                    containerStyle={ themeStyles.titleContainer }
                    text={ title }
                    textStyle={[ themeStyles.screenTitleMd, styles.titleText ]}
                />

                {/* If the preachings are loading, show a loading indicator */}
                { (isPreachingsLoading) && (
                    <UniActivityIndicator
                        style={{ marginTop: height * 0.32 }}
                        testID="home-loading"
                        uniProps={ (theme) => ({
                            color: theme.colors.button,
                            size: theme.fontSizes.xxl
                        }) }
                    />
                ) }

                {/* If the preachings are not loading, show the preachings */}
                { (!isPreachingsLoading && preachings.length > 0) && (
                    <PreachingTable />
                ) }

                {/* If the preachings are not loading and there are no preachings, show a message */}
                { (!isPreachingsLoading && preachings.length === 0) && (
                    <InfoText
                        containerStyle={{ marginTop: height * 0.30 }}
                        text={ translate('screens.preaching.messages.reportEmpty') }
                    />
                ) }
            </ScrollView>

            { ((currentMonth === month) && preachings.length > 0 && Boolean(user?.hoursRequirement) && user?.hoursRequirement > 0) && (
                <UniFab
                    icon={
                        <UniIonicons
                            name="information-circle-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: (theme.fontSizes.xl + 1)
                            }) }
                        />
                    }
                    onPress={ () => router.navigate('/(app)/(tabs)/preaching/pioner/preaching-info-modal') }
                    style={[ themeStyles.fabBottomRight, styles.fabInfo ]}
                    uniProps={ (theme) => ({
                        color: theme.colors.button,
                        touchColor: 'rgba(0, 0, 0, 0.15)'
                    }) }
                />
            ) }

            <UniFab
                icon={
                    <UniIonicons
                        name="reader-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.xl
                        }) }
                    />
                }
                onPress={ () => router.navigate('/(app)/(tabs)/preaching/pioner/report-modal') }
                style={[ themeStyles.fabBottomRight, styles.fabReport ]}
                uniProps={ (theme) => ({
                    color: theme.colors.button,
                    touchColor: 'rgba(0, 0, 0, 0.15)'
                }) }
            />

            <UniFab
                icon={
                    <UniIonicons
                        name="add-circle-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.xl
                        }) }
                    />
                }
                onPress={ handleNavigate }
                style={ themeStyles.fabBottomRight }
                uniProps={ (theme) => ({
                    color: theme.colors.button,
                    touchColor: 'rgba(0, 0, 0, 0.15)'
                }) }
            />
        </>
    );
}

export default PionerHomeScreen;