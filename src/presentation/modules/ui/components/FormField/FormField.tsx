import { ReactNode, useState, FC, useRef, useEffect } from 'react';
import { View, Text, TextInput, FocusEvent, TextInputInstance } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Hooks */
import { useUI } from '../../hooks';

/* Interfaces */
import { FormFieldProps } from './interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniTextInput = withUnistyles(TextInput);

/**
 * This component is responsible for displaying fields for forms of
 * different types but as long as it has to do with texts.
 *
 * @param {FormFieldProps} props
 * @return {ReactNode} Returns the component to show the field
 */
export const FormField: FC<FormFieldProps> = ({
    controlStyle,
    inputStyle,
    label,
    labelStyle,
    leftIcon,
    onChangeText,
    rightIcon,
    style,
    value,
    ...rest
}): ReactNode => {
    const [ isFocused, setIsFocused ] = useState<boolean>(false);
    const [ selection, setSelection ] = useState({
        start: value.length,
        end: value.length
    });

    const textInputRef = useRef<TextInputInstance>(null);

    const { keyboard } = useUI();

    /**
     * Handles the focus event of the form field by setting the `isFocused` state
     * to `true`, calling the `onFocus` prop if it exists, and setting the focus
     * to the text input field if it has been assigned to the `textInputRef` ref.
     * @param {FocusEvent} e - The focus event
     * @return {void} - Returns nothing
     */
    const handleFocus = (e: FocusEvent): void => {
        setIsFocused(true);
        rest.onFocus && rest.onFocus(e);
        textInputRef.current?.focus();
    }

    /**
     * Sets the `isFocused` state to `false`, removes focus from the text
     * input field, and calls the `onBlur` prop if it exists. Also, it
     * sets the `touched` state to `true` if the field has not been touched
     * before.
     *
     * @param {FocusEvent} e - The event
     *  that triggered the blur
     * @return {void} This function does not return anything.
     */
    const handleBlur = (e?: FocusEvent): void => {
        setIsFocused(false);
        textInputRef.current?.blur();
        rest.onBlur && e && rest.onBlur(e);
    }

    useEffect(() => {
        if (!keyboard.isVisible) textInputRef.current?.blur();
    }, [ keyboard.isVisible ]);

    return (
        <View style={[ themeStyles.formField, style ]}>

            {/* Field label */}
            <Text
                style={[ themeStyles.formLabel, labelStyle ]}
                testID="form-field-label"
            >
                { label }
            </Text>

            <View style={ themeStyles.focusExternalBorder(isFocused) }>
                <View style={ themeStyles.defaultBorder(isFocused) }>

                    {/* Input container */}
                    <View
                        style={[
                            themeStyles.formControl,
                            themeStyles.focusInternalBorder(isFocused),
                            controlStyle
                        ]}
                    >
                        { leftIcon }

                        {/* Text input */}
                        <UniTextInput
                            autoCorrect={ false }
                            onChangeText={ onChangeText }
                            onSelectionChange={ ({ nativeEvent }) => setSelection(nativeEvent.selection) }
                            selection={ selection }
                            style={[
                                themeStyles.formInput,
                                { textAlignVertical: (rest.multiline) ? 'top' : 'center' },
                                inputStyle
                            ]}
                            uniProps={ (theme) => ({
                                cursorColor: theme.colors.button,
                                placeholderTextColor: theme.colors.icon,
                                selectionColor: theme.colors.linkText
                            }) }
                            value={ value }
                            ref={ textInputRef }
                            { ...rest }
                            onBlur={ handleBlur }
                            onFocus={ handleFocus }
                            testID="form-field-text-input"
                        />

                        { rightIcon }
                    </View>
                </View>
            </View>
        </View>
    );
}