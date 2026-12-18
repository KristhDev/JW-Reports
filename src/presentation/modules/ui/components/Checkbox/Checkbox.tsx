import { FC } from 'react';
import { Pressable, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Interfaces */
import { CheckboxProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniPressable = withUnistyles(Pressable);
const UniIonicons = withUnistyles(Ionicons);

/**
 * Renders a checkbox component with the specified props.
 *
 * @param {CheckboxProps} props - The props for the checkbox component.
 * @param {string} props.label - The label for the checkbox.
 * @param {function} props.onPress - The function to be called when the checkbox is pressed.
 * @param {string} props.status - The status of the checkbox.
 * @param {object} props.style - The style object for the checkbox component.
 * @param {object} props.textStyle - The style object for the checkbox label.
 * @returns {ReactElement} The rendered checkbox component.
 */
export const Checkbox: FC<CheckboxProps> = ({ label, onPress, status, style, textStyle }) => {
    const isChecked = (status === 'checked');

    return (
        <View style={[ styles.container, style ]}>
            <UniPressable
                onPress={ onPress }
                uniProps={ (theme) => ({
                    android_ripple: {
                        color: theme.colors.button,
                        borderless: true,
                        radius: 18
                    }
                }) }
                testID="checkbox-pressable"
            >
                <View style={ styles.checkbox(isChecked) }>
                    <UniIonicons
                        uniProps={ (theme) => ({
                            color: (isChecked) ? theme.colors.contentHeader : 'transparent'
                        }) }
                        name="checkmark-sharp"
                        size={ 20 }
                        style={{ marginLeft: -2, marginTop: -2 }}
                    />
                </View>
            </UniPressable>

            <Text
                style={[ styles.text, textStyle ]}
                testID="checkbox-text"
            >
                { label }
            </Text>
        </View>
    );
}