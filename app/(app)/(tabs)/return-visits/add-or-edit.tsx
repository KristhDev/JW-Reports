import type { ReactNode } from 'react';

import { AddOrEditReturnVisit } from '@return-visits/screens';

/**
 * This screen is responsible for grouping the components to add or
 * edit a return visit.
 *
 * @return {ReactNode} rendered component to show form to add or edit a return visit
 */
export default function AddOrEditReturnVisitScreen(): ReactNode {
    return (<AddOrEditReturnVisit />);
}