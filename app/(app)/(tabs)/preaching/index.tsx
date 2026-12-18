import type { ReactNode } from 'react';

import { Redirect } from 'expo-router';

/* Constants */
import { pioners } from '@application/constants/utils';

/* Auth */
import { useAuth } from '@auth/hooks';

/**
 * Redirects to either the Pioner or Publisher tab based on the user's
 * assigned role.
 *
 * @returns A redirect to either the Pioner or Publisher tab.
 */
export default function PreachingRootScreen(): ReactNode {
    const { user } = useAuth();

    if (user.pioner !== pioners.NINGUNO) return <Redirect href="/(app)/(tabs)/preaching/pioner" />
    else return <Redirect href="/(app)/(tabs)/preaching/publisher" />
}