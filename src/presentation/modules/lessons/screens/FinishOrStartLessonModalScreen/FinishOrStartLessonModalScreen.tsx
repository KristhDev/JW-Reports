import { FC, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter, placeholdersService } from '@config/di';

/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { ModalActions, FormCalendar, DatetimeField } from '@ui/components';

/* Hooks */
import { useLessons } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

import { ModalProps } from '@ui/interfaces';

/* Styles */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This modal is responsible for grouping the components to finish
 * or start a lesson again.
 *
 * @param {ModalProps} { isOpen: boolean, onClose: () => void }
 * @return {ReactNode} rendered component to show list of modal
 */
const FinishOrStartLessonModalScreen: FC<ModalProps> = ({ isOpen, onClose }) => {
    const LESSONS_PLACEHOLDERS = placeholdersService.lessonsPlaceholders;

    const [ reschedule, setReschedule ] = useState<boolean>(false);

    const { selectedLesson, finishOrStartLesson } = useLessons();
    const { isLoading, executeAsyncAction } = useAsyncAction(finishOrStartLesson);
    const { translate } = useTranslation();
    const { userInterface } = useUI();

    const reprogramModalTitle = translate('modals.titles.reprogramAsk', {
        article: 'esta',
        attribute: translate('entities.lesson')
    });

    const finishModalTitle = translate('modals.titles.finishAsk', {
        article: 'esta',
        attribute: translate('entities.lesson')
    });

    const modalMsg = (selectedLesson.done) ? reprogramModalTitle : finishModalTitle;

    const confirmTextButton = (reschedule)
        ? translate('forms.actions.accept').toUpperCase()
        : (selectedLesson.done)
            ? translate('forms.actions.reprogram').toUpperCase()
            : translate('forms.actions.finish').toUpperCase();

    /**
     * When the user clicks the close button, the modal will close and the onClose function will be
     * called.
     *
     * @return {void} This function does not return anything.
     */
    const handleClose = (): void => {
        setReschedule(false);
        onClose();
    }

    /**
     * This is the confirmation function of the modal that executes one or another function
     * depending on selectdLesson, the reschedule state or the function parameters.
     *
     * @param {{ nextLesson: Date }} values - This is the values with nextLesson property to lesson
     * @return {void} This function does not return anything
     */
    const handleConfirm = (values?: { nextLesson: Date }): void => {
        if (!reschedule && !selectedLesson.done) {
            executeAsyncAction(new Date(selectedLesson.nextLesson), { onFinish: handleClose });
        }
        else if (reschedule && selectedLesson.done) {
            executeAsyncAction(values?.nextLesson || new Date(), { onFinish: handleClose });
        }
        else {
            setReschedule(true);
        }
    }

    const { handleSubmit, setFieldValue, values } = useAppForm<{ nextLesson: Date }>({
        defaultValues: { nextLesson: new Date(selectedLesson.nextLesson) }
    });

    return (
        <Modal isOpen={ isOpen }>
            { (!isLoading) ? (
                <View style={ themeStyles.modalContainer }>
                    { (!reschedule) ? (
                        <>

                            {/* Modal title  */}
                            <Text
                                style={ themeStyles.modalText }
                                testID="modal-text"
                            >
                                { modalMsg }
                            </Text>

                            {/* Modal actions */}
                            <ModalActions
                                cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                                confirmTextButton={ confirmTextButton }
                                onCancel={ handleClose }
                                onConfirm={ handleConfirm }
                                showCancelButton
                                showConfirmButton
                            />
                        </>
                    ) : (
                        <>

                            {/* Modal title in form */}
                            <Text style={[ themeStyles.modalText, themeStyles.modalTextSpacingMd ]}>
                                { translate('modals.lessons.descriptions.reprogramLesson') }
                            </Text>

                            {/* Next lesson field */}
                            { (userInterface.oldDatetimePicker) ? (
                                <DatetimeField
                                    disabled={ isLoading }
                                    icon={
                                        <UniIonicons
                                            name="calendar-outline"
                                            uniProps={ (theme) => ({
                                                color: theme.colors.contentHeader,
                                                size: theme.fontSizes.icon
                                            }) }
                                        />
                                    }
                                    inputDateFormat="DD/MM/YYYY"
                                    label={ translate('forms.labels.lessons.reprogramLesson') }
                                    mode="date"
                                    onChangeDate={ (date: string) => setFieldValue('nextLesson', timeAdapter.toDate(date)) }
                                    placeholder={ LESSONS_PLACEHOLDERS.SELECT_DAY }
                                    style={{ marginBottom: 0 }}
                                    value={ values.nextLesson.toString() }
                                />
                            ) : (
                                <FormCalendar
                                    editable={ !isLoading }
                                    icon={
                                        <UniIonicons
                                            name="calendar-outline"
                                            uniProps={ (theme) => ({
                                                color: theme.colors.contentHeader,
                                                size: theme.fontSizes.icon
                                            }) }
                                        />
                                    }
                                    inputDateFormat="DD/MM/YYYY"
                                    label={ translate('forms.labels.lessons.reprogramLesson') }
                                    onChangeDate={ (date: string) => setFieldValue('nextLesson', timeAdapter.toDate(date)) }
                                    style={{ marginBottom: 0 }}
                                    value={ values.nextLesson.toString() }
                                />
                            ) }

                            {/* Modal actions */}
                            <ModalActions
                                cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                                confirmTextButton={ confirmTextButton }
                                onCancel={ handleClose }
                                onConfirm={ () => handleSubmit(handleConfirm)() }
                                showCancelButton
                                showConfirmButton
                            />
                        </>
                    ) }
                </View>
            ) : (
                <UniActivityIndicator
                    testID="modal-loading"
                    uniProps={ (theme) => ({
                        color: theme.colors.button,
                        size: theme.fontSizes.xxl
                    }) }
                />
            ) }
        </Modal>
    );
}

export default FinishOrStartLessonModalScreen;