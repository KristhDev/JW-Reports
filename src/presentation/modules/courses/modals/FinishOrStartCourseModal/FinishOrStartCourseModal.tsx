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
 * This modal is responsible for grouping the components to finish
 * or start a course again.
 *
 * @param {ModalProps} { isOpen: boolean, onClose: () => void }
 * @return {ReactNode} rendered component to show modal
 */
const FinishOrStartCourseModal: FC<ModalProps> = ({ isOpen, onClose }): ReactNode => {
    const { selectedCourse, finishOrStartCourse } = useCourses();
    const { isLoading, executeAsyncAction } = useAsyncAction(finishOrStartCourse);
    const { translate } = useTranslation();

    const startAgainCourseQuestion = translate('modals.titles.startAgainAsk', {
        article: 'este',
        attribute: translate('entities.course')
    });

    const finishCourseQuestion = translate('modals.titles.finishAsk', {
        article: 'este',
        attribute: translate('entities.course')
    });

    const modalMessage = (selectedCourse.finished) ? startAgainCourseQuestion : finishCourseQuestion;

    const confirmTextButton = (selectedCourse.finished)
        ? translate('forms.actions.start').toUpperCase()
        : translate('forms.actions.finish').toUpperCase();

    /**
     * HandleConfirm() is a function that calls the finishOrStartCourse() function and passes the
     * onClose() function as an argument.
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
                    <Text
                        style={[ themeStyles.modalText, themeStyles.modalTextFlush ]}
                        testID="modal-text"
                    >
                        { modalMessage }
                    </Text>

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

export default FinishOrStartCourseModal;