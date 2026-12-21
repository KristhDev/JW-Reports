import type { ReactNode } from 'react';

import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Components */
import { ReturnVisitsList } from '../../components';
import { Fab } from '@ui/components';

/* Hooks */
import { useReturnVisits } from '../../hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This screen is responsible for grouping the components to show a list
 * of return visits according to the filter that is sent.
 *
 * @param {ReturnVisitsProps} { route: RouteProp } - This is a params of TopTabNavigation
 * @return {ReactNode} rendered component to show list of return visits
 */
const ReturnVisitsScreen = (): ReactNode => {
    const router = useRouter();

    const { clearSelectedReturnVisit } = useReturnVisits();

    /**
     * I'm going to clear the selectedReturnVisit and navigate to the add or edit screen.
     *
     * @return {void} This function does not return anything
     */
    const handleNavigate = (): void => {
        clearSelectedReturnVisit();
        router.navigate('/(app)/(tabs)/return-visits/add-or-edit');
    }

    return (
        <>
            <ReturnVisitsList />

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

export default ReturnVisitsScreen;
