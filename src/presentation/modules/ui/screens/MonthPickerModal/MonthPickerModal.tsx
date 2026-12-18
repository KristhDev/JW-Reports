import { ReactNode, FC, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { Button, ModalActions } from '../../components';
import { Modal } from '../Modal';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { MonthPickerModalProps } from './interfaces';

/* Utils */
import { Characters } from '@domain/utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniIonicons = withUnistyles(Ionicons);
const UniTextInput = withUnistyles(TextInput);

/**
 * A modal component for selecting a month and year.
 *
 * @param {boolean} isOpen - Whether the modal is open.
 * @param {string} monthDate - The initial month date.
 * @param {function} onClose - Callback function when the modal is closed.
 * @param {function} onConfirm - Callback function when the month and year are confirmed.
 * @return {ReactNode} The modal component.
 */
const MonthPickerModal: FC<MonthPickerModalProps> = ({ isOpen, monthDate, onClose, onConfirm }): ReactNode => {
    const { translate } = useTranslation();

    const [ monthNumber, setMonthNumber ] = useState<number>(timeAdapter.getMonthOfDate(monthDate));
    const [ year, setYear ] = useState<number>(timeAdapter.getYearOfDate(monthDate));

    const monthLabel = timeAdapter.getMonthName(monthNumber);

    /**
     * Handles the change in month number by adding the provided value and ensuring it stays within the valid range of 0-11.
     *
     * @param {number} value - The value to add to the current month number.
     * @return {void} Nothing is returned, the month number is updated internally.
     */
    const handleChangeMonthNumber = (value: number): void => {
        const monthValue = monthNumber + value;

        if (monthNumber > 11) setMonthNumber(0);
        if (monthNumber < 0) setMonthNumber(11);

        setMonthNumber(monthValue);
    }

    /**
     * Handles the selection of a month and year, updating the date accordingly and calling the onConfirm callback with the new date.
     *
     * @return {void} Nothing is returned, the onConfirm callback is called internally.
     */
    const handleSelectMonthYear = (): void => {
        const selectedDateWithMonthAndYear = timeAdapter.setMonthAndYearToDate(monthDate, monthNumber, year);
        onConfirm(selectedDateWithMonthAndYear);
    }

    /**
     * Handles the closing of the month picker modal, resetting the month and year to their initial values and calling the onClose callback.
     *
     * @return {void} Nothing is returned, the state is updated internally.
     */
    const handleClose = (): void => {
        setYear(timeAdapter.getYearOfDate(monthDate));
        setMonthNumber(timeAdapter.getMonthOfDate(monthDate));

        onClose();
    }

    return (
        <Modal isOpen={ isOpen }>
            <View style={ themeStyles.modalContainer }>
                <Text style={ styles.modalTitle }>
                    { translate('modals.preaching.titles.selectMonth') }
                </Text>

                <View style={ styles.modalContent }>
                    <View style={[ { width: '50%' }, styles.modalInputContainer ]}>
                        <Button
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
                            onPress={ () => handleChangeMonthNumber(-1) }
                        />

                        <View style={[ themeStyles.formControl, styles.controlInput ]}>
                            <UniTextInput
                                autoCorrect={ false }
                                editable={ false }
                                style={[ themeStyles.formInput, styles.modalInput ]}
                                testID="form-time-text-input-hour"
                                uniProps={ (theme) => ({
                                    cursorColor: theme.colors.button,
                                    placeholderTextColor: theme.colors.icon,
                                    selectionColor: theme.colors.linkText
                                }) }
                                value={ Characters.capitalize(monthLabel) }
                            />
                        </View>

                        <Button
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
                            onPress={ () => handleChangeMonthNumber(+1) }
                        />
                    </View>

                    <View style={[ { width: '30%' }, styles.modalInputContainer ]}>
                        <Button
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
                            onPress={ () => setYear(year - 1) }
                        />

                        <View style={[ themeStyles.formControl, styles.controlInput ]}>
                            <UniTextInput
                                autoCorrect={ false }
                                keyboardType="numeric"
                                maxLength={ 4 }
                                onChangeText={ (text) => setYear(+text) }
                                style={[ themeStyles.formInput, styles.modalInput ]}
                                testID="form-time-text-input-hour"
                                uniProps={ (theme) => ({
                                    cursorColor: theme.colors.button,
                                    placeholderTextColor: theme.colors.icon,
                                    selectionColor: theme.colors.linkText
                                }) }
                                value={ year.toString() }
                            />
                        </View>

                        <Button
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
                            onPress={ () => setYear(year + 1) }
                        />
                    </View>
                </View>

                <ModalActions
                    cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                    confirmTextButton={ translate('forms.actions.select').toUpperCase() }
                    onCancel={ handleClose }
                    onConfirm={ handleSelectMonthYear }
                    showCancelButton
                    showConfirmButton
                />
            </View>
        </Modal>
    );
}

export default MonthPickerModal;