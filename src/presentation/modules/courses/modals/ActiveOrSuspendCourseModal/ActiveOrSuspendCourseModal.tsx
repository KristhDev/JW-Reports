import { ReactNode, FC } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { ModalActions } from '@ui/components';

/* Hooks */
import { useCourses } from '../../hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { ModalProps } from '@ui/interfaces';

/* Styles */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

/**
 * This is a modal that groups the components to activate
 * or suspend a course.
 *
 * @param {ModalProps} { onClose: () => void, isOpen: boolean }
 * @return {ReactNode} Return jsx element to render the modal
 */
const ActiveOrSuspendCourseModal: FC<ModalProps> = ({ onClose, isOpen }): ReactNode => {
    const { selectedCourse, activeOrSuspendCourse } = useCourses();
    const { isLoading, executeAsyncAction } = useAsyncAction(activeOrSuspendCourse);

    const { translate } = useTranslation();

    const continueCourseQuestion = translate('modals.titles.continueAsk', {
        article: 'este',
        attribute: translate('entities.course')
    });

    const suspendCourseQuestion = translate('modals.titles.suspendAsk', {
        article: 'este',
        attribute: translate('entities.course')
    });

    const modalMsg = (selectedCourse.suspended) ? continueCourseQuestion : suspendCourseQuestion;

    const confirmTextButton = (selectedCourse.suspended)
        ? translate('forms.actions.accept').toUpperCase()
        : translate('forms.actions.suspend').toUpperCase();

    /**
     * HandleConfirm() is a function that calls activeOrSuspendCourse() and passes onClose() as an
     * argument.
     *
     * @return {void} This function does not return anything.
     */
    const handleConfirm = (): void => {
        executeAsyncAction({ onFinish: onClose });
    }

    return (
        <Modal isOpen={ isOpen }>
            { (!isLoading) ? (
                <View style={ themeStyles.modalContainer }>

                    {/* Modal text */}
                    <Text
                        style={[ themeStyles.modalText, themeStyles.modalTextFlush ]}
                        testID="modal-text"
                    >
                        { modalMsg }
                    </Text>

                    {/* Modal actions */}
                    <ModalActions
                        cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                        confirmTextButton={ confirmTextButton }
                        onCancel={ onClose }
                        onConfirm={ handleConfirm }
                        showCancelButton
                        showConfirmButton
                    />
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

export default ActiveOrSuspendCourseModal;