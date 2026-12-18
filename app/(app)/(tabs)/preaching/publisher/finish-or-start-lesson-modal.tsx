import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { FinishOrStartLessonModal } from '@lessons/screens';

export default function FinishOrStartLessonModalScreen(): ReactNode {
    const router = useRouter();

    const handleHideModal = () => {
        router.dismiss();
    }

    return (
        <FinishOrStartLessonModal
            isOpen
            onClose={ handleHideModal }
        />
    );
}