import type { ReactNode } from 'react';

import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Components */
import { RevisitsList } from '../../components';
import { Fab } from '@ui/components';

/* Hooks */
import { useRevisits } from '../../hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This screen is responsible for grouping the components to show a list
 * of revisits according to the filter that is sent.
 *
 * @param {RevisitsProps} { route: RouteProp } - This is a params of TopTabNavigation
 * @return {ReactNode} rendered component to show list of revisits
 */
const Revisits = (): ReactNode => {
    const router = useRouter();

    const { clearSelectedRevisit } = useRevisits();

    /**
     * I'm going to clear the selectedRevisit and navigate to the add or edit screen.
     *
     * @return {void} This function does not return anything
     */
    const handleNavigate = (): void => {
        clearSelectedRevisit();
        router.navigate('/(app)/(tabs)/revisits/add-or-edit');
    }

    return (
        <>
            <RevisitsList />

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

export default Revisits;
