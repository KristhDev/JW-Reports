import { ReactNode, useState, FC, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { Button } from '../Button';
import { ModalActions } from '../ModalActions';
import { Modal } from '../../screens';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { FormTimeProps } from './interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniIonicons = withUnistyles(Ionicons);
const UniTextInput = withUnistyles(TextInput);

/**
 * Renders a form time component.
 *
 * @param {FormTimeProps} props - The props for the form time component.
 * @param {boolean} props.editable - Determines if the time is editable.
 * @param {ReactNode} props.icon - The icon for the time button.
 * @param {string} props.inputDateFormat - The format of the input date.
 * @param {string} props.label - The label for the form field.
 * @param {StyleProp<TextStyle>} props.labelStyle - The style for the label.
 * @param {string} props.name - The name of the form field.
 * @param {StyleProp<ViewStyle>} props.style - The style for the form field container.
 * @return {ReactNode} The rendered form time component.
 */
export const FormTime: FC<FormTimeProps> = ({
    editable = true,
    icon,
    inputDateFormat,
    label,
    labelStyle,
    onChangeTime,
    style,
    value,
}): ReactNode => {
    const [ showHourPicker, setShowHourPicker ] = useState<boolean>(false);

    const [ time, setTime ] = useState<string>(() => timeAdapter.setSecondsToDate(value, 0));

    const [ hour, setHour ] = useState<string>(timeAdapter.format(time, timeAdapter.formats.HOURS));
    const [ minutes, setMinutes ] = useState<string>(timeAdapter.format(time, timeAdapter.formats.MINUTES));

    const { translate } = useTranslation();

    /**
     * This function is responsible for showing the hour picker modal and setting the touched state to true.
     * It also sets the hour and minutes of the state to the current hour and minutes of the time state.
     * @returns {void} This function does not return anything
     */
    const handleShowHourPicker = (): void => {
        setShowHourPicker(true);

        setHour(timeAdapter.format(time, timeAdapter.formats.HOURS));
        setMinutes(timeAdapter.format(time, timeAdapter.formats.MINUTES));
    }

    /**
     * When the user clicks the cancel button, the modal closes and the form field is no longer
     * touched.
     */
    const handleCancel = (): void => {
        setShowHourPicker(false);
    }

    /**
     * Adds the specified number of hours to the current hour in the state. If the resulting hour is greater than 23, it sets the hour to 0. If the resulting hour is less than 0, it sets the hour to 23.
     * @param {number} value - The number of hours to add to the current hour.
     * @returns {void} This function does not return anything
     */
    const addHour = (value: number): void => {
        let hourValue = Number(hour) + value;

        if (hourValue > 23) hourValue = 0;
        if (hourValue < 0) hourValue = 23;

        setHour(hourValue.toString().padStart(2, '0'));
    }

    /**
     * Adds the specified number of minutes to the current minutes in the state. If the resulting minutes is greater than 59, it sets the minutes to 0. If the resulting minutes is less than 0, it sets the minutes to 59.
     * @param {number} value - The number of minutes to add to the current minutes.
     * @returns {void} This function does not return anything
     */
    const addMinutes = (value: number): void => {
        let minutesValue = Number(minutes) + value;

        if (minutesValue > 59) minutesValue = 0;
        if (minutesValue < 0) minutesValue = 59;

        setMinutes(minutesValue.toString().padStart(2, '0'));
    }

    /**
     * Handles confirming the selected hour and minutes in the modal.
     *
     * Sets the time state to the selected hour and minutes, formats the hour and minutes to
     * strings with leading zeros, and sets the touched state of the form field to true.
     *
     * @returns {void} This function does not return anything
     */
    const handleConfirm = (): void => {
        const date = timeAdapter.setHoursMinutesAndSecondsToDate(time, Number(hour), Number(minutes), 0);

        setTime(date);
        setHour(timeAdapter.format(date, timeAdapter.formats.HOURS));
        setMinutes(timeAdapter.format(date, timeAdapter.formats.MINUTES));

        onChangeTime(date);
        setShowHourPicker(false);
    }

    /**
     * Handles setting the hour of the time state.
     *
     * Given a string value, it formats the hour to a string with leading zeros, and sets the hour state to the formatted value.
     * If the hour value is a single digit and greater than 2, it sets the hour to '00'. If the hour value is greater than 23, it sets the hour to '00'.
     * @param {string} value - The hour value to set the time state to.
     * @returns {void} This function does not return anything
     */
    const handleSetHour = (value: string): void => {
        let hourValue = value;

        if (hourValue.length === 1 && hourValue > '2') hourValue = '00';
        if (Number(hourValue) > 23) hourValue = '00';

        setHour(hourValue);
    }

    /**
     * Handles setting the minutes of the time state.
     *
     * Given a string value, it formats the minutes to a string with leading zeros, and sets the minutes state to the formatted value.
     * If the minutes value is a single digit and greater than 5, it sets the minutes to '00'. If the minutes value is greater than 59, it sets the minutes to '00'.
     * @param {string} value - The minutes value to set the time state to.
     * @returns {void} This function does not return anything
     */
    const handleSetMinutes = (value: string): void => {
        let minutesValue = value;

        if (minutesValue.length === 1 && minutesValue > '5') minutesValue = '00';
        if (Number(minutesValue) > 59) minutesValue = '00';

        setMinutes(minutesValue);
    }

    useEffect(() => {
        onChangeTime(time);
    }, []);

    return (
        <View style={[ themeStyles.formField, style ]}>

            {/* Field label */}
            <Text
                style={[ themeStyles.formLabel, labelStyle ]}
                testID="form-time-label"
            >
                { label }
            </Text>

            {/* Field control container */}
            <View style={{ flexDirection: 'row', width: '100%', alignItems: 'center' }}>
                <View style={[ themeStyles.formControl, { flex: 1 } ]}>

                    {/* Field input */}
                    <UniTextInput
                        autoCorrect={ false }
                        editable={ false }
                        style={[ themeStyles.formInput ]}
                        testID="form-time-text-input"
                        uniProps={ (theme) => ({
                            placeholderTextColor: theme.colors.icon,
                            selectionColor: theme.colors.linkText
                        }) }
                        value={ timeAdapter.format(value, inputDateFormat) }
                    />
                </View>

                {/* Field button */}
                <Button
                    disabled={ !editable }
                    containerStyle={ themeStyles.formInputBtn }
                    icon={ icon }
                    onPress={ handleShowHourPicker }
                    pressableStyle={ styles.timeButtonPressable }
                />
            </View>

            <Modal isOpen={ showHourPicker }>
                <View style={ themeStyles.modalContainer }>
                    <Text
                        style={[ themeStyles.formLabel, styles.modalLabelSpacing, labelStyle ]}
                        testID="form-time-label-modal"
                    >
                        { label }
                    </Text>

                    <View style={ styles.timeContainer }>
                        <View style={[ styles.controlGap, { alignItems: 'center' } ]}>
                            <Button
                                disabled={ !editable }
                                containerStyle={ styles.modalButtonContainer }
                                icon={
                                    <UniIonicons
                                        name="chevron-up-outline"
                                        uniProps={ (theme) => ({
                                            color: theme.colors.contentHeader,
                                            size: (theme.fontSizes.lg - 2)
                                        }) }
                                    />
                                }
                                onPress={ () => addHour(-1) }
                            />

                            <View style={[ themeStyles.formControl, styles.modalInputContainer ]}>
                                <UniTextInput
                                    autoCorrect={ false }
                                    editable={ editable }
                                    keyboardType="numeric"
                                    maxLength={ 2 }
                                    onChangeText={ handleSetHour }
                                    style={[ themeStyles.formInput, styles.modalInput ]}
                                    testID="form-time-text-input-hour"
                                    uniProps={ (theme) => ({
                                        cursorColor: theme.colors.button,
                                        placeholderTextColor: theme.colors.icon,
                                        selectionColor: theme.colors.linkText
                                    }) }
                                    value={ hour }
                                />
                            </View>

                            <Button
                                disabled={ !editable }
                                containerStyle={ styles.modalButtonContainer }
                                icon={
                                    <UniIonicons
                                        name="chevron-down-outline"
                                        uniProps={ (theme) => ({
                                            color: theme.colors.contentHeader,
                                            size: (theme.fontSizes.lg - 2)
                                        }) }
                                    />
                                }
                                onPress={ () => addHour(+1) }
                            />
                        </View>

                        <Text style={ styles.hourSeparator }>
                            :
                        </Text>

                        <View style={[ styles.controlGap, { alignItems: 'center' } ]}>
                            <Button
                                disabled={ !editable }
                                containerStyle={ styles.modalButtonContainer }
                                icon={
                                    <UniIonicons
                                        name="chevron-up-outline"
                                        uniProps={ (theme) => ({
                                            color: theme.colors.contentHeader,
                                            size: (theme.fontSizes.lg - 2)
                                        }) }
                                    />
                                }
                                onPress={ () => addMinutes(-1) }
                            />

                            <View style={[ themeStyles.formControl, styles.modalInputContainer ]}>
                                <UniTextInput
                                    autoCorrect={ false }
                                    editable={ editable }
                                    maxLength={ 2 }
                                    onChangeText={ handleSetMinutes }
                                    keyboardType="numeric"
                                    style={[ themeStyles.formInput, styles.modalInput ]}
                                    testID="form-time-text-input-minutes"
                                    uniProps={ (theme) => ({
                                        cursorColor: theme.colors.button,
                                        placeholderTextColor: theme.colors.icon,
                                        selectionColor: theme.colors.linkText
                                    }) }
                                    value={ minutes }
                                />
                            </View>

                            <Button
                                disabled={ !editable }
                                containerStyle={ styles.modalButtonContainer }
                                icon={
                                    <UniIonicons
                                        name="chevron-down-outline"
                                        uniProps={ (theme) => ({
                                            color: theme.colors.contentHeader,
                                            size: (theme.fontSizes.lg - 2)
                                        }) }
                                    />
                                }
                                onPress={ () => addMinutes(+1) }
                            />
                        </View>
                    </View>

                    <ModalActions
                        confirmTextButton={ translate('forms.actions.accept').toUpperCase() }
                        onConfirm={ handleConfirm }
                        showConfirmButton
                        cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                        onCancel={ handleCancel }
                        showCancelButton
                    />
                </View>
            </Modal>
        </View>
    );
}