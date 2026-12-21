import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { FinishOrStartLessonModalScreen as FinishOrStartLessonModalScreenComponent } from '@lessons/screens';

export default function FinishOrStartLessonModalScreen(): ReactNode {
    const router = useRouter();

    const handleHideModal = (): void => router.dismiss();

    return (
        <FinishOrStartLessonModalScreenComponent
            isOpen
            onClose={ handleHideModal }
        />
    );
}