import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { PassToCourseModal } from '@courses/modals';

import { useReturnVisits } from '@return-visits/hooks';

export default function PassToCourseModalScreen(): ReactNode {
    const router = useRouter();

    const { clearSelectedReturnVisit } = useReturnVisits();

    const handleHideModal = (): void => {
        router.dismiss();
        clearSelectedReturnVisit();
    }

    return (
        <PassToCourseModal
            isOpen
            onClose={ handleHideModal }
        />
    );
}