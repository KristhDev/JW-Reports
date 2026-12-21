import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { courseStates } from '@domain/constants';

import { CourseStateModal } from '@courses/modals';

export default function FinishOrRestartCourseModalScreen(): ReactNode {
    const router = useRouter();

    const handleHideModal = () => {
        router.dismiss();
    }

    return (
        <CourseStateModal
            isOpen
            onClose={ handleHideModal }
            state={ courseStates.FINISHED }
        />
    );
}