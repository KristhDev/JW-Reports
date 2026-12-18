import { FC, ReactNode } from 'react';

import { useRouter } from 'expo-router';

import { DeleteModal } from '@ui/screens';

import { useRevisits } from '@revisits/hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

import { DeleteRevisitModalProps } from './interfaces';

const DeleteRevisitModal: FC<DeleteRevisitModalProps> = ({ successDismissPath }): ReactNode => {
    const router = useRouter();

    const { deleteRevisit } = useRevisits();
    const { isLoading, executeAsyncAction } = useAsyncAction(deleteRevisit);
    const { translate } = useTranslation();

    const deleteRevisitModalTitle = translate('modals.titles.deleteAsk', {
        article: 'esta',
        attribute: translate('forms.fields.revisit')
    });

    const handleDeleteConfirm = () => {
        executeAsyncAction({
            onError: router.dismiss,
            onSuccess: () => router.dismissTo(successDismissPath)
        });
    }

    const handleHideModal = () => {
        router.dismiss();
    }

    return (
        <DeleteModal
            isLoading={ isLoading }
            isOpen
            onClose={ handleHideModal }
            onConfirm={ handleDeleteConfirm }
            text={ deleteRevisitModalTitle }
        />
    );
}

export default DeleteRevisitModal;