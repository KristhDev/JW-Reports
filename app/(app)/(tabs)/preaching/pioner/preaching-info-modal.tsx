import { ReactNode } from 'react';
import { useRouter } from 'expo-router';

import { PreachingInfoModal } from '@preaching/modals';

export default function PreachingInfoModalScreen(): ReactNode {
    const router = useRouter();

    const handleHideModal = (): void => router.dismiss();

    return (
        <PreachingInfoModal
            isOpen
            onClose={ handleHideModal }
        />
    );
}