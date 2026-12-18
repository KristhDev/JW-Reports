import { ReactNode, FC } from 'react';
import { TouchableOpacity } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Interfaces */
import { EyeBtnProps } from './interfaces';

/**
 * This component is responsible for displaying an eye-shaped button,
 * it is used for the password fields and to be able to display it.
 *
 * @param {EyeBtnProps} props { onToggle: (value: boolean) => void, value: boolean } - This is the
 * props for functionality of the component
 * - onToggle: This is a function to toggle the state of the value
 * - value: This is the current state of the value
 * @return {ReactNode} Return jsx element to render eye button
 */
const UniIonicons = withUnistyles(Ionicons);

export const EyeBtn: FC<EyeBtnProps> = ({ onToggle, value }): ReactNode => {
    
    return (
        <TouchableOpacity
            activeOpacity={ 0.75 }
            onPress={ () => onToggle(!value) }
            testID="eye-btn-touchable"
        >
            <UniIonicons
                uniProps={ (theme) => ({
                    color: theme.colors.icon,
                    size: theme.fontSizes.icon
                }) }
                name={ (value) ? 'eye-off-outline' : 'eye-outline' }
            />
        </TouchableOpacity>
    );
}