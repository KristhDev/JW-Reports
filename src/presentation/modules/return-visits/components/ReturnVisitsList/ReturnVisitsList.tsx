import { ReactNode, useCallback, useEffect } from 'react';
import { RefreshControl, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Href, useRouter } from 'expo-router';

/* Entities */
import { ReturnVisitEntity } from '@domain/entities';

/* Components */
import { ReturnVisitCard } from '@return-visits/components';
import { Filters, ListEmptyComponent, ListFooterComponent, SearchInput } from '@ui/components';

/* Hooks */
import { useReturnVisits, useReturnVisitsList } from '@return-visits/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

/**
 * This component is responsible for rendering a list of return visits based
 * on a filter that is passed from the screens, in addition to the
 * search for return visits.
 *
 * @param {ReturnVisitsListProps} { emptyMessage: string, filter: ReturnVisitFilter, title: string } - This is a props
 * to functionality of the component
 * - emptyMessage: This string is a message to display if there are no return visits
 * - filter: This string is a filter to load return visits
 * - title: This string is a title of screen
 * @return {ReactNode} Return a list of return visits
 */
export const ReturnVisitsList = (): ReactNode => {
    const router = useRouter();

    const { setSelectedReturnVisit } = useReturnVisits(); 

    const {
        emptyMsg,
        filter,
        isRefreshing,
        isReturnVisitsLoading,
        returnVisits,
        searchTerm,
        returnVisitsFiltersItems,

        onEndReach,
        onMountReturnVisits,
        onRefreshingReturnVisits,
        onSearchReturnVisits,
        setFilter
    } = useReturnVisitsList();

    /**
     * HandleShowModal is a function that takes a return visit and a setShowModal function as parameters and
     * sets the selectedReturnVisit to the return visit and sets the showModal to true.
     *
     * @param {ReturnVisitEntity} return visit - ReturnVisitEntity - this is the object that is being passed in from the parent
     * component
     * @param {(setShowModal: (value: boolean) => void)} setShowModal - (value: boolean) => void
     * @return {void} This function does not return any value
     */
    const handleShowModal = useCallback((returnVisit: ReturnVisitEntity, href: Href): void => {
        setSelectedReturnVisit(returnVisit);
        router.navigate(href);
    }, [ setSelectedReturnVisit, router ]);

    const renderHeader = useCallback(() => (
        <View style={ themeStyles.listHeaderContainer }>
            <SearchInput
                onClean={ () => onSearchReturnVisits('') }
                onSearch={ onSearchReturnVisits }
                refreshing={ isRefreshing }
                searchTerm={ searchTerm }
            />

            <Filters 
                items={ returnVisitsFiltersItems }
                selectedFilter={ filter }
                onFilterChange={ setFilter }
            />
        </View>
    ), [ filter, searchTerm, isRefreshing, isReturnVisitsLoading, returnVisitsFiltersItems ]);

    const renderListEmpty = useCallback(() => (
        <ListEmptyComponent
            msg={ emptyMsg }
            showMsg={ !isReturnVisitsLoading && returnVisits.length === 0 }
        />
    ), [ emptyMsg, isReturnVisitsLoading, returnVisits.length ]);

    const renderFooter = useCallback(() => (
        <ListFooterComponent
            marginTopPlus={ returnVisits.length === 0 }
            showLoader={ isReturnVisitsLoading }
        />
    ), [ returnVisits.length, isReturnVisitsLoading ]);

    const renderReturnVisitItem = useCallback(({ item }: { item: ReturnVisitEntity }) => {
        const handleDelete = () => handleShowModal(item, '/(app)/(tabs)/return-visits/delete-return-visit-modal');
        const handleDetail = () => router.navigate('/(app)/(tabs)/return-visits/detail');
        const handleEdit = () => router.navigate('/(app)/(tabs)/return-visits/add-or-edit');
        const handlePass = () => handleShowModal(item, '/(app)/(tabs)/return-visits/pass-to-course-modal');
        const handleReturnVisit = () => handleShowModal(item, '/(app)/(tabs)/return-visits/return-visit-modal');

        return (
            <View style={ styles.itemContainer }>
                <ReturnVisitCard
                    onDelete={ handleDelete }
                    onNavigateDetail={ handleDetail }
                    onNavigateEdit={ handleEdit }
                    onPass={ handlePass }
                    onReturnVisit={ handleReturnVisit }
                    returnVisit={ item }
                />
            </View>
        );
    }, []);

    useEffect(() => {
        onMountReturnVisits();
    }, [ filter ]);

    return (
        <FlashList
            centerContent
            contentContainerStyle={ styles.listContent }
            data={ returnVisits }
            ItemSeparatorComponent={ () => <View style={ styles.separator } /> }
            ListEmptyComponent={ renderListEmpty }
            ListFooterComponent={ renderFooter }
            ListHeaderComponent={ renderHeader }
            ListHeaderComponentStyle={{ alignSelf: 'flex-start' }}
            onEndReached={ onEndReach }
            onEndReachedThreshold={ 0.5 }
            refreshControl={
                <RefreshControl
                    onRefresh={ onRefreshingReturnVisits }
                    refreshing={ isRefreshing }
                />
            }
            renderItem={ renderReturnVisitItem }
        />
    );
}