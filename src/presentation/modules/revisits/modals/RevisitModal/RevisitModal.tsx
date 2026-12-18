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
import { useRevisits } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

/* Interfaces */
import { ModalProps } from '@ui/interfaces';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Scahemas */
import { generateNewRevisitFormSchema } from './schemas';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

type RevisitModalFormValues = { about: string; nextVisit: Date };

/**
 * This modal is responsible for grouping the components to
 * reschedule a revisit.
 *
 * @param {ModalProps} { isOpen: boolean, onClose: () => void }
 * @returns {ReactNode} Rendered component to show modal
 */
const RevisitModal: FC<ModalProps> = ({ isOpen, onClose }): ReactNode => {
    const revisitsPlaceholders = placeholdersService.revisitsPlaceholders;

    const [ completeMsg, setCompleteMsg ] = useState<string>('');
    const [ revisitPerson, setRevisitPerson ] = useState<boolean>(false);

    const { selectedRevisit, completeRevisit, saveRevisit } = useRevisits();
    const { translate } = useTranslation();
    const { userInterface } = useUI();

    const markAsVisitedTitle = translate('modals.titles.markAsk', {
        article: 'esta',
        attribute: translate('forms.fields.revisit'),
        mark: translate('screens.revisits.status.visited')
    });

    const visitAgainTitle = translate('modals.revisits.titles.visitAgain', {
        person: selectedRevisit.personName
    });

    const modalTitle = (selectedRevisit.done) ? visitAgainTitle : markAsVisitedTitle;

    const confirmTextButton = (revisitPerson)
        ? translate('forms.actions.save').toUpperCase()
        : (selectedRevisit.done)
            ? translate('forms.actions.accept').toUpperCase()
            : translate('forms.actions.mark').toUpperCase();

    /**
     * If the selectedRevisit.done is false, then call completeRevisit, otherwise if
     * selectedRevisit.done is true and values.next_visit is false, then setRevisitPerson to true,
     * otherwise if values.next_visit is true, then setRevisitPerson to false and call saveRevisit.
     * @param {{ about: string, nextVisit: Date }} values - { about: string, next_visit: Date }
     */
    const handleConfirm = async (values?: { about: string, nextVisit: Date }): Promise<void> => {
        if (!selectedRevisit.done) {
            const msg = await completeRevisit(onClose);
            setCompleteMsg(msg);
        }
        else if (selectedRevisit.done && !values?.nextVisit) {
            setRevisitPerson(true);
        }
        else if (values?.nextVisit) {
            setRevisitPerson(false);

            const revisitValues = {
                ...values,
                address: selectedRevisit.address,
                personName: selectedRevisit.personName,
                image: null
            }

            await saveRevisit({
                values: revisitValues,
                successMessage: translate('messages.revisits.visitAgian', { person: selectedRevisit.personName }),
                utils: { onFinish: onClose }
            });
        }
    }

    const { isLoading, executeAsyncAction } = useAsyncAction(handleConfirm);

    const { handleChange, handleSubmit, setFieldValue, values } = useAppForm<RevisitModalFormValues>({
        defaultValues: {
            about: selectedRevisit.about,
            nextVisit: new Date()
        },
        resolver: zodResolver(generateNewRevisitFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<RevisitModalFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<RevisitModalFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Closes the modal and sets the revisitPerson state to false.
     *
     * @return {void} This function does not return anything.
     */
    const handleClose = (): void => {
        setRevisitPerson(false);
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
                            testID="revisit-modal-complete-msg"
                        >
                            { completeMsg }
                        </Text>
                    ) }

                    {/* Modal title and actions */}
                    { (!revisitPerson) ? (
                        <>
                            <Text
                                style={[ themeStyles.modalText, themeStyles.modalTextFlush ]}
                                testID="revisit-modal-title"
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
                                testID="revisit-modal-title"
                            >
                                { translate('modals.revisits.messages.verifyInfo') }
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
                                    placeholder={ revisitsPlaceholders.ABOUT }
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
                                        placeholder={ revisitsPlaceholders.NEXT_VISIT }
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
                    testID="revisit-modal-loading"
                    uniProps={ (theme) => ({
                        color: theme.colors.button,
                        size: theme.fontSizes.xxl
                    }) }
                />
            ) }
        </Modal>
    );
}

export default RevisitModal;