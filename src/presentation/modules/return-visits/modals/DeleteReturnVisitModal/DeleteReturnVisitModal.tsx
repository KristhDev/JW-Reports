import { FC, ReactNode } from 'react';

import { useRouter } from 'expo-router';

import { DeleteModal } from '@ui/screens';

import { useReturnVisits } from '@return-visits/hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

import { DeleteReturnVisitModalProps } from './interfaces';

const DeleteReturnVisitModal: FC<DeleteReturnVisitModalProps> = ({ successDismissPath }): ReactNode => {
    const router = useRouter();

    const { deleteReturnVisit } = useReturnVisits();
    const { isLoading, executeAsyncAction } = useAsyncAction(deleteReturnVisit);
    const { translate } = useTranslation();

    const deleteReturnVisitModalTitle = translate('modals.titles.deleteAsk', {
        article: 'esta',
        attribute: translate('forms.fields.returnVisit')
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
            text={ deleteReturnVisitModalTitle }
        />
    );
}

export default DeleteReturnVisitModal;