import { ReactNode, Children, FC } from 'react';
import { View } from 'react-native';

/* Screens */
import { Modal } from '../Modal';

/* Components */
import { InfoText, ModalActions, RadioBtn } from '../../components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { OptionsModalProps } from './interfaces';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

/**
 * This modal is responsible for displaying various options with radio buttons
 * to select one and save it where needed.
 *
 * @param {OptionsModalProps} Props - This props is for config modal.
 * @return {ReactNode} Returns the component to show the field with radio
 */
const OptionsModal: FC<OptionsModalProps> = ({ isOpen, items, onCancel, onChangeValue, title, value }): ReactNode => {
    const { translate } = useTranslation();

    return (
        <Modal isOpen={ isOpen }>
            <View style={ themeStyles.modalContainer }>
                <InfoText
                    text={ title }
                    textStyle={ styles.modalTitle }
                    containerStyle={ styles.modalTitleContainer }
                />

                <View style={ styles.optionsContainer }>
                    { items.map(item => (
                        <RadioBtn
                            isSelected={ item.value === value }
                            key={ item.label }
                            label={ item.label }
                            onPress={ () => onChangeValue(item.value) }
                        />
                    )) }
                </View>

                <ModalActions
                    cancelButtonText={ translate('forms.actions.cancel').toUpperCase() }
                    onCancel={ onCancel }
                    showCancelButton
                />
            </View>
        </Modal>
    );
}

export default OptionsModal;