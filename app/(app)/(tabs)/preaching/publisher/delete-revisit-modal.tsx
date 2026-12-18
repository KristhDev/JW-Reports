import { ReactNode } from 'react';

import { DeleteRevisitModal } from '@revisits/modals';

export default function DeleteRevisitModalScreen(): ReactNode {
    return (
        <DeleteRevisitModal successDismissPath="/(app)/(tabs)/preaching/publisher" />
    );
}