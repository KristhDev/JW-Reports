import { ReactNode, FC } from 'react';
import { Pressable, View, Text } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Interfaces */
import { RadioBtnProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniPressable = withUnistyles(Pressable);

/**
 * This component is responsible for displaying a radio button with a
 * label to select an option.
 *
 * @param {RadioBtnProps} props
 * @return {ReactNode} Returns the component to show the field with radio
 */
export const RadioBtn: FC<RadioBtnProps> = ({ isSelected, label, onPress, style }): ReactNode => {
    return (
        <View
            style={[ styles.radioContainer, style ]}
            testID="radio-btn-container"
        >
            <UniPressable
                onPress={ onPress }
                uniProps={ (theme) => ({
                    android_ripple: {
                        color: theme.colors.button,
                        borderless: true,
                        radius: 15
                    }
                }) }
                testID="radio-btn-pressable"
            >
                <View style={ styles.radioPressable(isSelected) }>
                    <View style={ styles.radioCircle(isSelected) } />
                </View>
            </UniPressable>

            <Text
                onPress={ onPress }
                style={ styles.radioLabel }
                testID="radio-btn-text"
            >
                { label }
            </Text>
        </View>
    );
}