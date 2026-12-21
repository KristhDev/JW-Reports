import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { ReturnVisitModal } from '@return-visits/modals';

export default function ReturnVisitModalScreen(): ReactNode {
    const router = useRouter();

    const handleHideModal = () => {
        router.dismiss();
    }

    return (
        <ReturnVisitModal
            isOpen
            onClose={ handleHideModal }
        />
    );
}