import { ReactNode, FC } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Constants */
import { courseStates } from '@domain/constants';

/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { ModalActions } from '@ui/components';

/* Hooks */
import { useCourses } from '../../hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { CourseStateModalProps } from './interfaces';

/* Styles */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

const STATE_TEXT_KEYS = {
    [courseStates.SUSPENDED]: {
        blockedQuestion: 'modals.titles.continueAsk',
        question: 'modals.titles.suspendAsk',
        blockedAction: 'forms.actions.accept',
        action: 'forms.actions.suspend'
    },
    [courseStates.FINISHED]: {
        blockedQuestion: 'modals.titles.startAgainAsk',
        question: 'modals.titles.finishAsk',
        blockedAction: 'forms.actions.start',
        action: 'forms.actions.finish'
    }
} as const;

/**
 * This modal asks to confirm a course state transition: it allows suspending
 * an active course or continuing a suspended one, and finishing an active
 * course or starting a finished one again.
 *
 * @param {CourseStateModalProps} { isOpen: boolean, onClose: () => void, state }
 * @return {ReactNode} rendered component to show modal
 */
const CourseStateModal: FC<CourseStateModalProps> = ({ isOpen, onClose, state }): ReactNode => {
    const { selectedCourse, updateCourseState } = useCourses();
    const { isLoading, executeAsyncAction } = useAsyncAction(updateCourseState);
    const { translate } = useTranslation();

    const isBlocked = (selectedCourse.state === state);
    const nextState = isBlocked ? courseStates.ACTIVE : state;

    const textKeys = STATE_TEXT_KEYS[state];
    const questionKey = isBlocked ? textKeys.blockedQuestion : textKeys.question;
    const actionKey = isBlocked ? textKeys.blockedAction : textKeys.action;

    const modalMessage = translate(questionKey, {
        article: 'este',
        attribute: translate('entities.course')
    });

    const confirmTextButton = translate(actionKey).toUpperCase();

    /**
     * HandleConfirm() is a function that calls the updateCourseState() function with the
     * next state and passes the onClose() function as an argument.
     *
     * @return {void} This function does not return anything.
     */
    const handleConfirm = (): void => {
        executeAsyncAction(nextState, { onFinish: onClose });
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

export default CourseStateModal;
