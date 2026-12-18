import { ReactNode, FC } from 'react';
import { Modal as ModalRN, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Interfaces */
import { ModalProps } from './interfaces';

/* Styles */
import { styles } from './styles';

/**
 * This modal is a layout for the other modals of the app.
 *
 * @param {ModalProps} { children: ReactNode, isOpen: boolean }
 * @return {ReactNode} Return jsx element to render the modal
 */
const Modal: FC<ModalProps> = ({ children, isOpen }): ReactNode => {
    return (
        <ModalRN
            animationType="fade"
            statusBarTranslucent
            transparent={ true }
            visible={ isOpen }
        >
            <View style={ styles.container }>
                <KeyboardAwareScrollView contentContainerStyle={ styles.keyboardContent }>
                    { children }
                </KeyboardAwareScrollView>
            </View>
        </ModalRN>
    );
}

export default Modal;