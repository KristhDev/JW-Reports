import { ReactNode } from 'react';

import { DeleteReturnVisitModal } from '@return-visits/modals';

export default function DeleteReturnVisitModalScreen(): ReactNode {
    return (
        <DeleteReturnVisitModal successDismissPath="/(app)/(tabs)/preaching/publisher" />
    );
}