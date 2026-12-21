import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { courseStates } from '@domain/constants';

import { CourseStateModal } from '@courses/modals';

import { useCourses } from '@courses/hooks';

export default function SuspendOrContinueCourseModalScreen(): ReactNode {
    const router = useRouter();

    const { clearSelectedCourse } = useCourses();

    const handleHideModal = () => {
        router.dismiss();
        clearSelectedCourse();
    }

    return (
        <CourseStateModal
            isOpen
            onClose={ handleHideModal }
            state={ courseStates.SUSPENDED }
        />
    );
}