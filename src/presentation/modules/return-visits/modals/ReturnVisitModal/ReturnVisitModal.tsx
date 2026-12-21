import { ReactNode, useState, FC } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter, placeholdersService, toasterAdapter } from '@config/di';

/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { DatetimeField, FormCalendar, FormField, ModalActions } from '@ui/components';

/* Hooks */
import { useReturnVisits } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

/* Interfaces */
import { ModalProps } from '@ui/interfaces';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Scahemas */
import { generateNewReturnVisitFormSchema } from './schemas';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

type ReturnVisitModalFormValues = { about: string; nextVisit: Date };

/**
 * This modal is responsible for grouping the components to
 * reschedule a return visit.
 *
 * @param {ModalProps} { isOpen: boolean, onClose: () => void }
 * @returns {ReactNode} Rendered component to show modal
 */
const ReturnVisitModal: FC<ModalProps> = ({ isOpen, onClose }): ReactNode => {
    const returnVisitsPlaceholders = placeholdersService.returnVisitsPlaceholders;

    const [ completeMsg, setCompleteMsg ] = useState<string>('');
    const [ returnVisitPerson, setReturnVisitPerson ] = useState<boolean>(false);

    const { selectedReturnVisit, completeReturnVisit, saveReturnVisit } = useReturnVisits();
    const { translate } = useTranslation();
    const { userInterface } = useUI();

    const markAsVisitedTitle = translate('modals.titles.markAsk', {
        article: 'esta',
        attribute: translate('forms.fields.returnVisit'),
        mark: translate('screens.returnVisits.status.visited')
    });

    const visitAgainTitle = translate('modals.returnVisits.titles.visitAgain', {
        person: selectedReturnVisit.personName
    });

    const modalTitle = (selectedReturnVisit.done) ? visitAgainTitle : markAsVisitedTitle;

    const confirmTextButton = (returnVisitPerson)
        ? translate('forms.actions.save').toUpperCase()
        : (selectedReturnVisit.done)
            ? translate('forms.actions.accept').toUpperCase()
            : translate('forms.actions.mark').toUpperCase();

    /**
     * If the selectedReturnVisit.done is false, then call completeReturnVisit, otherwise if
     * selectedReturnVisit.done is true and values.next_visit is false, then setReturnVisitPerson to true,
     * otherwise if values.next_visit is true, then setReturnVisitPerson to false and call saveReturnVisit.
     * @param {{ about: string, nextVisit: Date }} values - { about: string, next_visit: Date }
     */
    const handleConfirm = async (values?: { about: string, nextVisit: Date }): Promise<void> => {
        if (!selectedReturnVisit.done) {
            const msg = await completeReturnVisit(onClose);
            setCompleteMsg(msg);
        }
        else if (selectedReturnVisit.done && !values?.nextVisit) {
            setReturnVisitPerson(true);
        }
        else if (values?.nextVisit) {
            setReturnVisitPerson(false);

            const returnVisitValues = {
                ...values,
                address: selectedReturnVisit.address,
                personName: selectedReturnVisit.personName,
                image: null
            }

            await saveReturnVisit({
                values: returnVisitValues,
                successMessage: translate('messages.returnVisits.visitAgian', { person: selectedReturnVisit.personName }),
                utils: { onFinish: onClose }
            });
        }
    }

    const { isLoading, executeAsyncAction } = useAsyncAction(handleConfirm);

    const { handleChange, handleSubmit, setFieldValue, values } = useAppForm<ReturnVisitModalFormValues>({
        defaultValues: {
            about: selectedReturnVisit.about,
            nextVisit: new Date()
        },
        resolver: zodResolver(generateNewReturnVisitFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<ReturnVisitModalFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<ReturnVisitModalFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Closes the modal and sets the returnVisitPerson state to false.
     *
     * @return {void} This function does not return anything.
     */
    const handleClose = (): void => {
        setReturnVisitPerson(false);
        onClose();
    }

    /**
     * Handles the press event of the save button by submitting the form
     * if it is valid or showing the errors if it is not.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(executeAsyncAction, handleInvalid)();
    }

    return (
        <Modal isOpen={ isOpen }>
            { (!isLoading) ? (
                <View style={ themeStyles.modalContainer }>

                    {/* Complete message */}
                    { (completeMsg !== '') && (
                        <Text
                            style={[ themeStyles.modalText, themeStyles.modalTextSpacingXl ] }
                            testID="return-visit-modal-complete-msg"
                        >
                            { completeMsg }
                        </Text>
                    ) }

                    {/* Modal title and actions */}
                    { (!returnVisitPerson) ? (
                        <>
                            <Text
                                style={[ themeStyles.modalText, themeStyles.modalTextFlush ]}
                                testID="return-visit-modal-title"
                            >
                                { modalTitle }
                            </Text>

                            <ModalActions
                                cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                                confirmTextButton={ confirmTextButton }
                                onCancel={ handleClose }
                                onConfirm={ executeAsyncAction }
                                showCancelButton
                                showConfirmButton
                            />
                        </>
                    ) : (
                        <>

                            {/* Modal title in form */}
                            <Text
                                style={[ themeStyles.modalText, themeStyles.modalTextSpacingXl ] }
                                testID="return-visit-modal-title"
                            >
                                { translate('modals.returnVisits.messages.verifyInfo') }
                            </Text>

                            <View style={{ alignItems: 'center' }}>

                                {/* About field */}
                                <FormField
                                    controlStyle={ styles.controlPadding }
                                    editable={ !isLoading }
                                    inputStyle={ styles.aboutInput }
                                    label={ translate('forms.labels.personAbout') }
                                    multiline
                                    numberOfLines={ 10 }
                                    onChangeText={ handleChange('about') }
                                    placeholder={ returnVisitsPlaceholders.ABOUT }
                                    value={ values.about }
                                />

                                {/* Next visit field */}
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
                                        label={ translate('forms.labels.nextVisit') }
                                        mode="date"
                                        onChangeDate={ (date: string) => setFieldValue('nextVisit', timeAdapter.toDate(date)) }
                                        placeholder={ returnVisitsPlaceholders.NEXT_VISIT }
                                        style={{ marginBottom: 0 }}
                                        value={ values.nextVisit.toString() }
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
                                        label={ translate('forms.labels.nextVisit') }
                                        onChangeDate={ (date: string) => setFieldValue('nextVisit', timeAdapter.toDate(date)) }
                                        style={{ marginBottom: 0 }}
                                        value={ values.nextVisit.toString() }
                                    />
                                ) }

                                {/* Modal actions */}
                                <ModalActions
                                    cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                                    confirmTextButton={ confirmTextButton }
                                    onCancel={ handleClose }
                                    onConfirm={ handlePress }
                                    showCancelButton
                                    showConfirmButton
                                />
                            </View>
                        </>
                    ) }
                </View>
            ) : (
                <UniActivityIndicator
                    testID="return-visit-modal-loading"
                    uniProps={ (theme) => ({
                        color: theme.colors.button,
                        size: theme.fontSizes.xxl
                    }) }
                />
            ) }
        </Modal>
    );
}

export default ReturnVisitModal;