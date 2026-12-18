import { ReactNode } from 'react';

import { DeleteLessonModal } from '@lessons/modals';

export default function DeleteLessonModalScreen(): ReactNode {
    return (
        <DeleteLessonModal successDismissPath="/(app)/(tabs)/preaching/publisher" />
    );
}