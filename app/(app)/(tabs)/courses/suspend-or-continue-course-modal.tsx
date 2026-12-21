import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { courseStates } from '@domain/constants';

import { CourseStateModal } from '@courses/modals';

export default function SuspendOrContinueCourseModalScreen(): ReactNode {
    const router = useRouter();

    const handleHideModal = (): void => router.dismiss();

    return (
        <CourseStateModal
            isOpen
            onClose={ handleHideModal }
            state={ courseStates.SUSPENDED }
        />
    );
}