import { ReactNode, useState, FC } from 'react';
import { View, Text, Pressable, TextInput } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Screens */
import { OptionsModal } from '../../screens';

/* Interfaces */
import { FormSelectProps } from './interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniIonicons = withUnistyles(Ionicons);
const UniTextInput = withUnistyles(TextInput);

/**
 * This component is responsible for displaying a field to select a value among
 * several through a modal and then displays the value in the input.
 *
 * @param {FormSelectProps} props
 * @return {ReactNode} Returns the component to show the field
 */
export const FormSelect: FC<FormSelectProps> = ({
    controlStyle,
    icon,
    inputContainerStyle,
    inputTextStyle,
    items,
    label,
    labelStyle,
    onChange,
    placeholder,
    style,
    title,
    value
}): ReactNode => {
    const [ isFocused, setIsFocused ] = useState<boolean>(false);
    const [ showModal, setShowModal ] = useState<boolean>(false);

    /**
     * When the user clicks on the button, the modal will show and the input will be focused.
     *
     * @return {void} This function returns nothing
     */
    const handleShowModal = (): void => {
        setShowModal(true);
        setIsFocused(true);
    }

    /**
     * When the user clicks the button, the modal will close and the input will be marked as touched.
     *
     * @return {void} This function returns nothing
     */
    const handleHideModal = (): void => {
        setIsFocused(false);
        setShowModal(false);
    }

    /**
     * When the user clicks on a button, the value of the button is set to the value of the input
     * field, and the modal is hidden.
     *
     * @param {string} value - string - the value of the input
     * @return {void} This function returns nothing
     */
    const handleChangeValue = (value: string): void => {
        onChange && onChange(value);
        handleHideModal();
    }

    return (
        <>
            <View style={[ themeStyles.formField, style ]}>

                {/* Field label */}
                <Text
                    style={[ themeStyles.formLabel, labelStyle ]}
                    testID="form-select-label"
                >
                    { label }
                </Text>

                <View style={ themeStyles.focusExternalBorder(isFocused) }>
                    <View style={ themeStyles.defaultBorder(isFocused) }>
                        {/* Field control */}
                        <View
                            style={[
                                themeStyles.formControl,
                                themeStyles.focusInternalBorder(isFocused),
                                controlStyle
                            ]}
                        >

                            {/* Field input */}
                            <Pressable
                                onPress={ handleShowModal }
                                style={{ flex: 1 }}
                                testID="form-select-pressable"
                            >
                                <View style={[ themeStyles.formSelectPressableContainer, inputContainerStyle ]}>
                                    { icon }

                                    <UniTextInput
                                        autoCorrect={ false }
                                        editable={ false }
                                        placeholder={ placeholder }
                                        style={[ themeStyles.formInput, inputTextStyle ]}
                                        testID="form-select-input"
                                        uniProps={ (theme) => ({ placeholderTextColor: theme.colors.icon }) }
                                        value={ String(items.find(i => i.value === value)?.label || '') }
                                    />

                                    <UniIonicons
                                        name="chevron-down-outline"
                                        uniProps={ (theme) => ({
                                            color: theme.colors.icon,
                                            size: theme.fontSizes.icon
                                        }) }
                                    />
                                </View>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </View>

            {/* Modal to show options for select */}
            <OptionsModal
                isOpen={ showModal }
                items={ items }
                onCancel={ handleHideModal }
                onChangeValue={ handleChangeValue }
                title={ title }
                value={ value }
            />
        </>
    );
}