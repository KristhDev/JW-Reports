import { ReactNode, FC } from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Screens */
import { Modal } from '..';

/* Components */
import { ModalActions } from '../../components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { DeleteModalProps } from './interfaces';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

/**
 * This modal is for removing resources of all kinds.
 *
 * @param {DeleteModalProps} Props for delete one resource.
 * @return {ReactNode} rendered component to show delete modal
 */
const DeleteModal: FC<DeleteModalProps> = ({ text, isLoading, isOpen, onClose, onConfirm }): ReactNode => {
    const { translate } = useTranslation();

    return (
        <Modal isOpen={ isOpen }>
            { (!isLoading) ? (
                <View style={ themeStyles.modalContainer }>

                    {/* Modal text */}
                    <Text
                        style={[ themeStyles.modalText, { marginBottom: 0 } ]}
                        testID="delete-modal-title"
                    >
                        { text }
                    </Text>

                    {/* Modal actions */}
                    <ModalActions
                        cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                        confirmTextButton={ translate('forms.actions.delete').toUpperCase() }
                        onCancel={ onClose }
                        onConfirm={ onConfirm }
                        showCancelButton
                        showConfirmButton
                    />
                </View>
            ) : (
                <UniActivityIndicator
                    testID="delete-modal-loading"
                    uniProps={ (theme) => ({
                        color: theme.colors.button,
                        size: theme.fontSizes.xxl
                    }) }
                />
            ) }
        </Modal>
    );
}

export default DeleteModal;