import { FC, ReactNode } from 'react';

import { useRouter } from 'expo-router';

import { DeleteModal } from '@ui/screens';

import { useLessons } from '@lessons/hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

import { DeleteLessonModalProps } from './interfaces';

const DeleteLessonModal: FC<DeleteLessonModalProps> = ({ successDismissPath }): ReactNode => {
    const router = useRouter();

    const { deleteLesson } = useLessons();
    const { isLoading, executeAsyncAction } = useAsyncAction(deleteLesson);
    const { translate } = useTranslation();

    const deleteLessonModalTitle = translate('modals.titles.deleteAsk', {
        article: 'esta',
        attribute: translate('forms.fields.lesson')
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
            text={ deleteLessonModalTitle }
        />
    );
}

export default DeleteLessonModal;