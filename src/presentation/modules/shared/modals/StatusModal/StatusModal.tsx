import { ReactNode } from 'react';
import { Linking, Text, View } from 'react-native';


/* Screens */
import { Modal } from '@ui/screens';

/* Components */
import { ModalActions } from '@ui/components';

/* Hooks */
import { useStatus } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Styles */
import { themeStyles } from '@theme/styles';

/**
 * This modal is responsible for displaying the success and error
 * states of the app.
 *
 * @return {ReactNode} return jsx element to render status modal
 */
const StatusModal = (): ReactNode => {
    const { message, clearStatus } = useStatus();
    const { translate } = useTranslation();

    const configMsg = translate('messages.permissions.request');

    const btnText = (message === configMsg)
        ? translate('forms.actions.settings').toUpperCase()
        : translate('forms.actions.ok').toUpperCase();

    /**
     * If the message is the config message, open the settings page, otherwise clear the status.
     *
     * @return {void} This function returns nothing
     */
    const handleClose = (): void => {
        clearStatus();
        if (message === configMsg) Linking.openSettings();
    }

    return (
        <Modal isOpen={ !!message }>
            <View style={[ themeStyles.modalContainer, { minHeight: 120 } ]}>

                {/* Modal text */}
                <View>
                    <Text style={[ themeStyles.modalText, { marginBottom: 0 } ]}>
                        { message }
                    </Text>
                </View>

                {/* Modal actions */}
                <ModalActions
                    cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                    confirmTextButton={ btnText }
                    onCancel={ clearStatus }
                    onConfirm={ handleClose }
                    showCancelButton={ (message === configMsg) }
                    showConfirmButton
                />
            </View>
        </Modal>
    );
}

export default StatusModal;