import { FC, ReactNode } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Components */
import { Link } from '../Link';

/* Interfaces */
import { ToasterProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniPressable = withUnistyles(Pressable);
const UniIonicons = withUnistyles(Ionicons);

/**
 * A functional component that displays a toaster notification with an optional message,
 * confirm action, and cancel action. The toaster animates its entrance and exit.
 *
 * @param {ToasterProps} props - The component props.
 * @returns {ReactNode} The rendered toaster component.
 */
export const Toaster: FC<ToasterProps> = ({ cancelAction, confirmAction, onClose, message, style, textStyle }): ReactNode => {
    const { width } = useWindowDimensions();

    return (
        <View style={[ styles.toasterContainer(width), style ]}>
            <View style={[ styles.toasterContent ]}>
                <Text style={[ styles.toasterText, textStyle ]}>
                    { message }
                </Text>

                <View style={[ styles.toasterCloseButton ]}>
                    <UniPressable
                        onPress={ onClose }
                        uniProps={ (theme) => ({ android_ripple: { color: theme.colors.buttonTransparent } }) }
                    >
                        <UniIonicons
                            name="close"
                            uniProps={ (theme) => ({
                                color: theme.colors.icon,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    </UniPressable>
                </View>
            </View>

            { (!!confirmAction || !!cancelAction) && (
                <View style={ styles.toasterActionsContainer }>
                    { (!!confirmAction) && (
                        <Link
                            onPress={ confirmAction.onPress }
                            style={ confirmAction.touchableStyle }
                            textStyle={ confirmAction.textStyle }
                        >
                            { confirmAction.label }
                        </Link>
                    ) }

                    { (!!cancelAction) && (
                        <Link
                            onPress={ cancelAction.onPress }
                            style={ cancelAction.touchableStyle }
                            textStyle={ cancelAction.textStyle }
                        >
                            { cancelAction.label }
                        </Link>
                    ) }
                </View>
            ) }
        </View>
    );
}