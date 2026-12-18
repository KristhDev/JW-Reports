import { ReactNode, FC } from 'react'

/* Constants */
import { LANGUAGE_OPTIONS } from '@application/constants/utils';

/* Screens */
import { OptionsModal } from '@ui/screens';

/* Hooks */
import { useTranslation, useUI } from '@ui/hooks';

/* Interfaces */
import { ModalProps } from '@ui/interfaces';
import { Languages } from '@infrastructure/interfaces';

/**
 * This is a modal that allows the user to change the theme.
 *
 * @param {ModalProps} { isOpen, onClose }
 * @return {ReactNode} Return jsx element to render modal of theme
 */
const LanguageModal: FC<ModalProps> = ({ isOpen, onClose }): ReactNode => {
    const { changeLanguage, translate } = useTranslation();
    const { userInterface } = useUI();

    const handleChangeLanguage = (value: Languages): void => {
        changeLanguage(value);
        onClose();
    }

    return (
        <OptionsModal
            isOpen={ isOpen }
            items={ LANGUAGE_OPTIONS }
            onCancel={ onClose }
            onChangeValue={ handleChangeLanguage }
            title={ translate('modals.ui.titles.language') }
            value={ userInterface.language }
        />
    );
}

export default LanguageModal;