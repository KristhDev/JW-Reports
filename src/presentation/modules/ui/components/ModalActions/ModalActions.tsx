import { ReactNode, FC } from 'react';
import { View } from 'react-native';
import { UnistylesThemes, withUnistyles } from 'react-native-unistyles';

/* Components */
import { Button, ButtonProps } from '../Button';

/* Interfaces */
import { ModalActionsProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniButton = withUnistyles(Button);

/**
 * Renders the modal actions component with the provided props.
 *
 * @param {ModalActionsProps} props - The props for the modal actions component.
 * @return {ReactNode} The rendered modal actions component.
 */
export const ModalActions: FC<ModalActionsProps> = ({ confirmTextButton, onConfirm, cancelButtonText, onCancel, showCancelButton, showConfirmButton }): ReactNode => {
    const uniProps = (theme: UnistylesThemes[keyof UnistylesThemes]): Partial<ButtonProps> => ({ underlayColor: theme.colors.buttonTranslucent });

    return (
        <View style={ styles.modalActions }>
            { showCancelButton && (
                <UniButton
                    containerStyle={ styles.modalButton }
                    onPress={ onCancel! }
                    text={ cancelButtonText! }
                    textStyle={ styles.modalButtonText }
                    pressableStyle={{ backgroundColor: 'transparent' }}
                    uniProps={ uniProps }
                />
            ) }

            { showConfirmButton && (
                <UniButton
                    containerStyle={ styles.modalButton }
                    onPress={ onConfirm! }
                    text={ confirmTextButton! }
                    textStyle={ styles.modalButtonText }
                    pressableStyle={{ backgroundColor: 'transparent' }}
                    uniProps={ uniProps }
                />
            ) }
        </View>
    );
}