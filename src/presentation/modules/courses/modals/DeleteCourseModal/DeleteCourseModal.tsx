import { ReactNode } from 'react';

import { useRouter } from 'expo-router';

import { DeleteModal } from '@ui/screens';

import { useCourses } from '@courses/hooks';
import { useAsyncAction, useTranslation } from '@ui/hooks';

const DeleteCourseModal = (): ReactNode => {
    const router = useRouter();

    const { deleteCourse } = useCourses();
    const { isLoading, executeAsyncAction } = useAsyncAction(deleteCourse);
    const { translate } = useTranslation();

    const deleteCourseModalTitle = translate('modals.titles.deleteAsk', {
        article: 'este',
        attribute: translate('forms.fields.course')
    });

    const handleDeleteConfirm = (): void => {
        executeAsyncAction({
            onError: router.dismiss,
            onSuccess: () => router.dismissTo('/(app)/(tabs)/courses')
        });
    }

    const handleHideModal = (): void => router.dismiss();

    return (
        <DeleteModal
            isLoading={ isLoading }
            isOpen
            onClose={ handleHideModal }
            onConfirm={ handleDeleteConfirm }
            text={ deleteCourseModalTitle }
        />
    );
}

export default DeleteCourseModal;