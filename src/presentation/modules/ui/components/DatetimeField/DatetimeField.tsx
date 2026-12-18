import { ReactNode, useState, FC } from 'react';
import { View, Text, TextInput } from 'react-native';
import DateTimePicker from '@expo/ui/community/datetime-picker';
import { withUnistyles } from 'react-native-unistyles';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { Button } from '../Button';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { DatetimeFieldProps } from './interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniTextInput = withUnistyles(TextInput);
const UniDateTimePicker = withUnistyles(DateTimePicker);

/**
 * This component is responsible for displaying a field to select a
 * Date type data, be it a date or time.
 *
 * @param {DatetimeFieldProps} props {
 *      controlStyle: StyleProp<ViewStyle>,
 *      disabled: boolean,
 *      icon: ReactNode,
 *      inputDateFormat: string,
 *      inputStyle: StyleProp<TextStyle>,
 *      label: string,
 *      labelStyle: StyleProp<TextStyle>,
 *      mode: 'date' | 'time' | 'datetime',
 *      name: string,
 *      style: StyleProp<TextStyle>,
 *      ...rest
 *  } - This is a props for functionality of the component
 * - controlStyle: The style of the control field
 * - icon: The icon to be displayed on the right side of the field
 * - inputDateFormat: The format of the input field
 * - inputStyle: The style of the input field
 * - label: The label of the field
 * - labelStyle: The style of the label
 * - mode: The mode of the field
 * - name: The name of the field
 * - style: The style of the field
 * @return {ReactNode} Returns the component to show the field to select a date
 */
export const DatetimeField: FC<DatetimeFieldProps> = ({
    controlStyle,
    disabled,
    icon,
    inputDateFormat,
    inputStyle,
    label,
    labelStyle,
    mode,
    onChangeDate,
    style,
    value,
    ...rest
}): ReactNode => {
    const [ open, setOpen ] = useState<boolean>(false);
    const { translate } = useTranslation();

    const handleConfirm = (date: Date) => {
        onChangeDate(timeAdapter.toISOString(date));
        setOpen(false);
    }

    const handleCancel = (): void => setOpen(false);

    return (
        <View style={[ themeStyles.formField, style ]}>

            {/* Field label */}
            <Text
                style={[ themeStyles.formLabel, labelStyle ]}
                testID="datetimefield-label"
            >
                { label }
            </Text>

            {/* Field control container */}
            <View style={{ flexDirection: 'row', width: '100%', alignItems: 'center' }}>
                <View
                    style={[
                        themeStyles.formControl,
                        { flex: 1 },
                        controlStyle
                    ]}
                >

                    {/* Field input */}
                    <UniTextInput
                        autoCorrect={ false }
                        style={[ themeStyles.formInput, inputStyle ]}
                        testID="datetimefield-text-input"
                        uniProps={ (theme) => ({
                            placeholderTextColor: theme.colors.icon,
                            selectionColor: theme.colors.linkText
                        }) }
                        value={ timeAdapter.format(value, inputDateFormat) }
                        { ...rest }
                        editable={ false }
                    />
                </View>

                {/* Field button */}
                <Button
                    disabled={ disabled }
                    containerStyle={ themeStyles.formInputBtn }
                    icon={ icon }
                    onPress={ () => setOpen(true) }
                    pressableStyle={ styles.buttonPressable }
                />
            </View>

            {/* Modal to pick datetime */}
            { (open) && (
                <UniDateTimePicker
                    mode={ mode }
                    negativeButton={{ label: translate('forms.actions.cancel').toUpperCase() }}
                    onDismiss={ handleCancel }
                    onValueChange={ (_, date) => handleConfirm(date) }
                    positiveButton={{ label: translate('forms.actions.select').toUpperCase() }}
                    presentation="dialog"
                    uniProps={ (theme, rt) => ({
                        accentColor: theme.colors.button,
                        themeVariant: rt.themeName
                    }) }
                    value={ timeAdapter.toDate(value) }
                />
            ) }
        </View>
    );
}