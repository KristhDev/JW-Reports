import { ReactNode, FC } from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { withUnistyles } from 'react-native-unistyles';

/* Components */
import { Fab } from '../Fab';

/* Interfaces */
import { BackButtonProps } from './interfaces';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component shows a custom button to navigate to the
 * previous screen
 *
 * @param {BackButtonProps} props - This is a props to functionality of the component
 * @return {ReactNode} Return jsx element to render back button
 */
export const BackButton: FC<BackButtonProps> = ({ color, onPress }): ReactNode => {
    return (
        <UniFab
            color="transparent"
            icon={
                <UniIonicons
                    name="arrow-back-outline"
                    uniProps={ (theme) => ({
                        color: color ?? theme.colors.button,
                        size: (theme.fontSizes.lg - 2)
                    }) }
                />
            }
            onPress={ () => onPress && onPress() }
            uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
        />
    );
}