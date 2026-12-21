import { ReactNode, FC, useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { messagesService, placeholdersService, toasterAdapter } from '@config/di';

/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { FormField, ModalActions } from '@ui/components';

/* Hooks */
import { useCourses } from '../../hooks';
import { useReturnVisits } from '@return-visits/hooks';
import { useAppForm, useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { ModalProps } from '@ui/interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This modal is responsible for grouping the components to
 * return visit a course.
 *
 * @param {ModalProps} { isOpen: boolean, onClose: () => void }
 * @return {ReactNode} rendered component to show modal
 */
const PassToCourseModal: FC<ModalProps> = ({ isOpen, onClose }): ReactNode => {
    const coursesMessages = messagesService.coursesMessages;
    const coursesPlaceholders = placeholdersService.coursesPlaceholders;
    const [ startCourse, setStartCourse ] = useState<boolean>(false);

    const { selectedReturnVisit } = useReturnVisits();
    const { saveCourse } = useCourses();
    const { isLoading, executeAsyncAction } = useAsyncAction(saveCourse);
    const { translate } = useTranslation();

    const startCourseTitle = translate('modals.courses.titles.startCourse', { person: selectedReturnVisit.personName });

    /**
     * This is the confirmation function of the modal that executes one or another function
     * depending on startCourse or the function parameters.
     *
     * @param {{ publication: string }} values - This is the values with publication property to create course
     * @return {void} This function does not return anything
     */
    const handleConfirm = (values?: { publication: string }): void => {
        if (!startCourse) {
            setStartCourse(true);
            return;
        }

        if (!values?.publication || values?.publication.length === 0) {
            toasterAdapter.showToast(coursesMessages.PUBLICATION_MIN_LENGTH);
            onClose();
            setStartCourse(false);

            return;
        }

        const data = {
            personName: selectedReturnVisit.personName,
            personAbout: selectedReturnVisit.about,
            personAddress: selectedReturnVisit.address,
            publication: values?.publication!
        }

        executeAsyncAction({ values: data, utils: { onFinish: onClose } });
        setStartCourse(false);
    }

    const { handleChange, handleSubmit, setFieldValue, values } = useAppForm<{ publication: string }>({
        defaultValues: { publication: '' }
    });

    /**
     * When the user clicks the close button, the modal closes and the startCourse state is set to
     * false.
     *
     * @return {void} This function does not return anything
     */
    const handleClose = (): void => {
        onClose();
        setStartCourse(false);
    }

    useEffect(() => {
        setFieldValue('publication', '');
    }, [ startCourse, setFieldValue ]);

    return (
        <Modal isOpen={ isOpen }>
            { (!isLoading) ? (
                <View style={ themeStyles.modalContainer }>
                    { (!startCourse) ? (
                        <>

                            {/* Modal title */}
                            <Text
                                style={[ themeStyles.modalText, themeStyles.modalTextFlush ]}
                                testID="modal-text"
                            >
                                { startCourseTitle }
                            </Text>

                            {/* Modal actions */}
                            <ModalActions
                                cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                                confirmTextButton={ translate('forms.actions.accept').toUpperCase() }
                                onCancel={ handleClose }
                                onConfirm={ handleConfirm }
                                showCancelButton
                                showConfirmButton
                            />
                        </>
                    ) : (
                        <View>

                            {/* Modal title in form */}
                            <Text style={[ themeStyles.modalText, themeStyles.modalTextSpacingMd ]}>
                                { coursesMessages.WRITE_STUDY_PUBLICATION }
                            </Text>

                            {/* Publication field */}
                            <FormField
                                leftIcon={
                                    <UniIonicons
                                        name="book-outline"
                                        uniProps={ (theme) => ({
                                            color: theme.colors.icon,
                                            size: theme.fontSizes.icon
                                        }) }
                                    />
                                }
                                label={ translate('forms.labels.studyPublication') }
                                onChangeText={ handleChange('publication') }
                                placeholder={ coursesPlaceholders.PUBLICATION }
                                style={{ marginBottom: 0 }}
                                value={ values.publication }
                            />

                            {/* Modal actions in form */}
                            <ModalActions
                                cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                                confirmTextButton={ translate('forms.actions.accept').toUpperCase() }
                                onCancel={ handleClose }
                                onConfirm={ () => handleSubmit(handleConfirm)() }
                                showCancelButton
                                showConfirmButton
                            />
                        </View>
                    ) }
                </View>
            ) : (
                <UniActivityIndicator
                    uniProps={ (theme) => ({
                        color: theme.colors.button,
                        size: theme.fontSizes.xxl
                    }) }
                />
            ) }
        </Modal>
    );
}

export default PassToCourseModal;