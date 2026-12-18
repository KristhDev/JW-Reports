import type { RevisitFilter } from '../types';

export const revisitsFilters: Record<Uppercase<RevisitFilter>, RevisitFilter> = {
    ALL: 'all',
    UNVISITED: 'unvisited',
    VISITED: 'visited',
}
