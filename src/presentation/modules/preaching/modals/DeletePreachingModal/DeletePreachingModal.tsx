import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { DeleteModal } from '@ui/screens';

import { usePreaching } from '@preaching/hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

const DeletePreachingModal = (): ReactNode => {
    const router = useRouter();

    const { deletePreaching } = usePreaching();
    const { isLoading, executeAsyncAction } = useAsyncAction(deletePreaching);
    const { translate } = useTranslation();

    const deletePreachingModalTitle = translate('modals.titles.deleteAsk', {
        article: 'este',
        attribute: translate('forms.fields.preachingDay'),
    });

    const handleDeleteConfirm = (): void => {
        executeAsyncAction({
            onError: router.dismiss,
            onSuccess: () => router.dismissTo('/(app)/(tabs)/preaching/pioner/index')
        });
    }

    const handleHideModal = (): void => router.dismiss();

    return (
        <DeleteModal
            isLoading={ isLoading }
            isOpen
            onClose={ handleHideModal }
            onConfirm={ handleDeleteConfirm }
            text={ deletePreachingModalTitle }
        />
    );
}

export default DeletePreachingModal;