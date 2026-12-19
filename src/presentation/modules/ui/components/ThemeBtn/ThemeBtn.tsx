import { ReactNode } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { withUnistyles } from 'react-native-unistyles';

/* Constants */
import { themes } from '@domain/constants';

/* Components */
import { Fab } from '../Fab';

/* Hooks */
import { useTheme } from '@theme/hooks';

/* Styles */
import { styles } from './styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for render button to change
 * app theme.
 *
 * @return {ReactNode} Return jsx element to render a button of theme
 */
export const ThemeBtn = (): ReactNode => {
    const { setTheme, state: { theme } } = useTheme();

    return (
        <UniFab
            icon={
                <UniIonicons
                    name={ (theme === themes.DARK) ? 'sunny-outline' : 'moon-outline' }
                    style={{ marginLeft: (theme === themes.DARK) ? 0 : 1, marginBottom: 1 }}
                    uniProps={ (unistylesTheme) => ({
                        color: unistylesTheme.colors.contentHeader,
                        size: (theme === themes.DARK) ? (unistylesTheme.fontSizes.lg + 3) : (unistylesTheme.fontSizes.icon + 5)
                    }) }
                />
            }
            onPress={ () => setTheme((theme === themes.DARK) ? themes.LIGHT : themes.DARK) }
            style={ styles.fabPosition }
            touchColor="rgba(0, 0, 0, 0.15)"
            uniProps={ (unistylesTheme) => ({ color: unistylesTheme.colors.button }) }
        />
    );
}
