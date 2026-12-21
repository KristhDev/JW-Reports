import { useCallback, useMemo, useState } from 'react';

import { returnVisitsService } from '@config/di';

import { returnVisitsFilters } from '@domain/constants';

import type { ReturnVisitFilter } from '@domain/types';

import { useReturnVisits } from '@return-visits/hooks';
import { useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

const useReturnVisitsList = () => {
    const returnVisitsFiltersItems = returnVisitsService.returnVisitsFiltersItems;

    const [ searchTerm, setSearchTerm ] = useState<string>('');
    const [ isRefreshing, setIsRefreshing ] = useState<boolean>(false);

    const {
        hasMoreReturnVisits,
        isReturnVisitsLoading,
        returnVisitFilter,
        returnVisits,
        removeReturnVisits,
        setReturnVisitsPagination,
        loadReturnVisits,
    } = useReturnVisits();

    const [ filter, setFilter ] = useState<ReturnVisitFilter>(returnVisitFilter);

    const { wifi } = useNetwork();
    const { translate } = useTranslation();

    const generateEmptyMsg = (filter: ReturnVisitFilter): string => {
        if (filter === returnVisitsFilters.ALL) return translate('messages.returnVisits.notAdded');
        if (filter === returnVisitsFilters.VISITED) return translate('messages.returnVisits.noMade');
        if (filter === returnVisitsFilters.UNVISITED) return translate('messages.returnVisits.noVisit');
    
        return translate('messages.returnVisits.notAdded');
    }

    const noFoundResultsMsg = translate('messages.noResults', {
        attribute: translate('entities.returnVisits'),
        search: searchTerm.trim()
    });

    const emptyMessage = useMemo(() => generateEmptyMsg(filter), [ filter, translate ]);

    const emptyMsg = useMemo(
        () => (searchTerm.trim().length > 0) ? noFoundResultsMsg : emptyMessage,
        [ searchTerm, noFoundResultsMsg, emptyMessage ]
    );

    /**
     * When the user refreshes the page, the search term is reset, the pagination is reset, the
     * return visits are removed, and the return visits are loaded.
     *
     * @return {Promise<void>} This function returns nothing
     */
    const onRefreshingReturnVisits = useCallback(async (): Promise<void> => {
        if (isReturnVisitsLoading) return;

        setIsRefreshing(true);
        setSearchTerm('');

        if (wifi.hasConnection) {
            removeReturnVisits();
            setReturnVisitsPagination({ from: 0, to: 9 });
            await loadReturnVisits({ filter, refresh: true });
        }

        setIsRefreshing(false);
    }, [ isReturnVisitsLoading, wifi.hasConnection, filter ]);

    /**
     * If the search string is not empty, reset the pagination, remove the return visits, load the return visits,
     * and set the refreshing state to false.
     *
     * @param {string} search - string
     * @return {Promise<void>} This function returns nothing
     */
    const onSearchReturnVisits = useCallback(async (search: string): Promise<void> => {
        if (isReturnVisitsLoading) return;
        setSearchTerm(search);

        if (wifi.hasConnection) {
            setReturnVisitsPagination({ from: 0, to: 9 });
            removeReturnVisits();
            await loadReturnVisits({ filter, search, refresh: true });
        }
    }, [ isReturnVisitsLoading, wifi.hasConnection, filter ]);

    /**
     * If there are no more return visits to load, or if return visits are already loading, return. Otherwise,
     * load more return visits.
     *
     * @return {Promise<void>} This function does not return any value
     */
    const onEndReach = useCallback( async (): Promise<void> => {
        if (!hasMoreReturnVisits || returnVisits.length === 0 || isReturnVisitsLoading || !wifi.hasConnection) return;
        await loadReturnVisits({ filter, search: searchTerm, loadMore: true });
    }, [ hasMoreReturnVisits, returnVisits.length, isReturnVisitsLoading, wifi.hasConnection, filter, searchTerm ]);

    const onMountReturnVisits = useCallback(async (): Promise<void> => {
        if (isReturnVisitsLoading) return;

        removeReturnVisits();
        loadReturnVisits({ filter, search: searchTerm, refresh: true });
    }, [ filter, isReturnVisitsLoading ]);

    return {
        emptyMsg,
        isRefreshing,
        isReturnVisitsLoading,
        returnVisits,
        returnVisitsFiltersItems,
        searchTerm,

        filter,
        setFilter,

        onEndReach,
        onMountReturnVisits,
        onRefreshingReturnVisits,
        onSearchReturnVisits
    }
}

export default useReturnVisitsList;