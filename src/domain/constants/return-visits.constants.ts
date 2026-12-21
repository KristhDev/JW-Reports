import type { ReturnVisitFilter } from '../types';

export const returnVisitsFilters: Record<Uppercase<ReturnVisitFilter>, ReturnVisitFilter> = {
    ALL: 'all',
    UNVISITED: 'unvisited',
    VISITED: 'visited',
}
