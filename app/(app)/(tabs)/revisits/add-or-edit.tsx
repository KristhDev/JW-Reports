import type { ReactNode } from 'react';

import { AddOrEditRevisit } from '@revisits/screens';

/**
 * This screen is responsible for grouping the components to add or
 * edit a revisit.
 *
 * @return {ReactNode} rendered component to show form to add or edit a revisit
 */
export default function AddOrEditRevisitScreen(): ReactNode {
    return (<AddOrEditRevisit />);
}