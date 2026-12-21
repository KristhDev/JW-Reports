import { ReactNode, useState } from 'react';
import { ActivityIndicator, ScrollView, RefreshControl } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Entities */
import { LessonEntity, ReturnVisitEntity } from '@domain/entities';

/* Components */
import { LessonCard } from '@lessons/components';
import { ReturnVisitCard } from '@return-visits/components';
import { Fab, InfoText, Title } from '@ui/components';

/* Hooks */
import { useCourses } from '@courses/hooks';
import { useLessons } from '@lessons/hooks';
import { useReturnVisits } from '@return-visits/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { useTranslation } from '@ui/hooks';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This screen is in charge of grouping the components to list the preaching days by
 * selectedDate, in addition to being the main screen that is shown to the
 * authenticated user.
 *
 * @return {ReactNode} rendered component to show list of preaching days
 */
const PublisherHomeScreen = (): ReactNode => {
    const [ isRefreshing, setIsRefreshing ] = useState<boolean>(false);

    const router = useRouter();

    const { setSelectedCourse } = useCourses();
    const { isLastLessonLoading, lastLesson, loadLastLesson, setSelectedLesson } = useLessons();
    const { isLastReturnVisitLoading, lastReturnVisit, setSelectedReturnVisit, loadLastReturnVisit } = useReturnVisits();

    const { translate } = useTranslation();

    const lastLessonTitle = translate('screens.ui.titles.last', { 
        attribute: translate('entities.lesson') 
    }).toUpperCase();

    const lastReturnVisitTitle = translate('screens.ui.titles.last', { 
        attribute: translate('entities.returnVisit') 
    }).toUpperCase();

    /**
     * Refreshes the state by loading the most recent lesson and return visit data.
     * Sets the refreshing state to false before and after the load operations.
     *
     * @return {Promise<void>} A promise that resolves when the refresh is complete.
     */
    const handleRefreshing = async (): Promise<void> => {
        setIsRefreshing(false);
        await Promise.all([ loadLastLesson(), loadLastReturnVisit() ]);
        setIsRefreshing(false);
    }

    const handleShowLessonModal = (lesson: LessonEntity, href: Href): void => {
        setSelectedLesson(lesson);
        router.navigate(href);
    }

    const handleShowReturnVisitModal = (returnVisit: ReturnVisitEntity, href: Href): void => {
        setSelectedReturnVisit(returnVisit);
        router.navigate(href);
    }

    return (
        <>
            <ScrollView
                contentContainerStyle={ themeStyles.homeScrollContent }
                refreshControl={
                    <RefreshControl
                        colors={[ '#000' ]}
                        onRefresh={ handleRefreshing }
                        refreshing={ isRefreshing }
                    />
                }
                style={{ flex: 1 }}
            >
                <Title
                    containerStyle={[ themeStyles.titleContainer, styles.lessonTitleContainer ]}
                    text={ lastLessonTitle }
                    textStyle={ themeStyles.screenTitleMd }
                />

                {/* If the last lesson loading, show a loading indicator */}
                { (isLastLessonLoading) && (
                    <UniActivityIndicator
                        style={ styles.centeredPlaceholder }
                        testID="last-lesson-loading"
                        uniProps={ (theme) => ({
                            color: theme.colors.button,
                            size: theme.fontSizes.xxl
                        }) }
                    />
                ) }

                {/* If the last lesson not loading and last lesson not found, show a message */}
                { (!isLastLessonLoading && !lastLesson?.id) && (
                    <InfoText
                        containerStyle={ styles.centeredPlaceholder }
                        text={ translate('screens.preaching.messages.emptyLastLesson') }
                    />
                ) }

                { (!isLastLessonLoading && lastLesson?.id) && (
                    <LessonCard
                        lesson={ lastLesson }
                        onClick={ () => setSelectedCourse(lastLesson.course) }
                        onDelete={ () => handleShowLessonModal(lastLesson, '/(app)/(tabs)/preaching/publisher/delete-lesson-modal') }
                        onFinish={ () => handleShowLessonModal(lastLesson, '/(app)/(tabs)/preaching/publisher/finish-or-start-lesson-modal') }
                        onNavigateDetail={ () => router.navigate('/(app)/(tabs)/preaching/publisher/lesson-detail') }
                        onNavigateEdit={ () => router.navigate('/(app)/(tabs)/preaching/publisher/add-or-edit-lesson') }
                    />
                ) }

                <Title
                    containerStyle={[ themeStyles.titleContainer, styles.returnVisitTitleContainer ]}
                    text={ lastReturnVisitTitle }
                    textStyle={ themeStyles.screenTitleMd }
                />

                {/* If the last returnVisit loading, show a loading indicator */}
                { (isLastReturnVisitLoading) && (
                    <UniActivityIndicator
                        style={ styles.centeredPlaceholder }
                        testID="last-return-visit-loading"
                        uniProps={ (theme) => ({
                            color: theme.colors.button,
                            size: theme.fontSizes.xxl
                        }) }
                    />
                ) }

                {/* If the last returnVisit not loading and last returnVisit not found, show a message */}
                { (!isLastReturnVisitLoading && !lastReturnVisit?.id) && (
                    <InfoText
                        containerStyle={ styles.centeredPlaceholder }
                        text={ translate('screens.preaching.messages.emptyLastReturnVisit') }
                    />
                ) }

                { (!isLastReturnVisitLoading && lastReturnVisit?.id) && (
                    <ReturnVisitCard
                        onDelete={ () => handleShowReturnVisitModal(lastReturnVisit, '/(app)/(tabs)/preaching/publisher/delete-return-visit-modal') }
                        onNavigateDetail={ () => router.navigate('/(app)/(tabs)/preaching/publisher/return-visit-detail') }
                        onNavigateEdit={ () => router.navigate('/(app)/(tabs)/preaching/publisher/add-or-edit-return-visit') }
                        onPass={ () => handleShowReturnVisitModal(lastReturnVisit, '/(app)/(tabs)/preaching/publisher/pass-to-course-modal') }
                        onReturnVisit={ () => handleShowReturnVisitModal(lastReturnVisit, '/(app)/(tabs)/preaching/publisher/return-visit-modal') }
                        returnVisit={ lastReturnVisit }
                    />
                ) }
            </ScrollView>

            <UniFab
                icon={
                    <UniIonicons
                        name="reader-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.xl
                        }) }
                    />
                }
                onPress={ () => router.navigate('/(app)/(tabs)/preaching/publisher/report-modal') }
                style={ themeStyles.fabBottomRight }
                uniProps={ (theme) => ({
                    color: theme.colors.button,
                    touchColor: 'rgba(0, 0, 0, 0.15)'
                }) }
            />
        </>
    );
}

export default PublisherHomeScreen;
