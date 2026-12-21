import { ReactNode, useEffect } from 'react';
import { Href, Redirect, Stack, useRouter } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';

/* DI */
import { toasterAdapter } from '@config/di';

/* Constants */
import { courseStates, pioners } from '@domain/constants';

/* Components */
import { Header, HeaderButtons } from '@ui/components';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { useCourses } from '@courses/hooks';
import { useLessons } from '@lessons/hooks';
import { useReturnVisits } from '@return-visits/hooks';
import { useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

export default function PublisherLayout(): ReactNode {
    const router = useRouter();

    const { colors } = useUnistyles().theme;

    const { user } = useAuth();
    const { selectedCourse } = useCourses();
    const { selectedLesson, loadLastLesson } = useLessons();
    const { selectedReturnVisit, loadLastReturnVisit } = useReturnVisits();
    const { wifi } = useNetwork();
    const { translate } = useTranslation();

    const addOrEditLessonTitleNavigation = translate('navigation.titles.lesson', {
        action: (selectedLesson.id !== '')
            ? translate('forms.actions.edit')
            : translate('forms.actions.add')
    });

    const addOrEditReturnVisitTitleNavigation = translate('navigation.titles.returnVisit', {
        action: (selectedReturnVisit.id !== '')
            ? translate('forms.actions.edit')
            : translate('forms.actions.add')
    });

    const lessonDetailSubtitleNavigation = translate('navigation.titles.courseTo', {
        name: selectedCourse.personName
    });

    const returnVisitDetailModalTitle = translate('navigation.titles.returnVisitTo', {
        name: selectedReturnVisit.personName
    });

    /**
     * Navigate to the route specified by the href parameter.
     *
     * @param {Href} href - The route to navigate to.
     *
     * @return {void} This function does not return anything
     */
    const handleGoTo = (href: Href): void => {
        router.navigate(href);
    }

    useEffect(() => {
        if (!wifi.hasConnection) {
            toasterAdapter.showNetworkError();
            return;
        }

        loadLastLesson();
        loadLastReturnVisit();
    }, []);

    if (user.pioner !== pioners.NINGUNO) return (<Redirect href="/(app)/(tabs)/preaching/pioner" />);

    return (
        <Stack
            screenOptions={{
                animation: 'ios_from_right',
                contentStyle: { backgroundColor: colors.background },
                headerShadowVisible: false,
                headerStyle: { backgroundColor: colors.header },
                headerTintColor: colors.headerText
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    header: ({ options }) => (
                        <Header
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                        >
                            <HeaderButtons
                                logoutButton
                                changeMonthButton
                                settingsButtons
                            />
                        </Header>
                    ),
                    title: translate('navigation.titles.home')
                }}
            />

            <Stack.Screen
                name="add-or-edit-lesson"
                options={{
                    header: ({ options }) => (
                        <Header
                            showBackButton
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                        >
                            <HeaderButtons
                                deleteButton={ selectedLesson.id !== '' }
                                onPressDeleteButton={ () => handleGoTo('/(app)/(tabs)/preaching/publisher/delete-lesson-modal') }
                            />
                        </Header>
                    ),
                    title: addOrEditLessonTitleNavigation
                }}
            />

            <Stack.Screen
                name="lesson-detail"
                options={{
                    header: ({ options }) => (
                        <Header
                            showBackButton
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                            subtitle={ lessonDetailSubtitleNavigation }
                        >
                            <HeaderButtons
                                deleteButton={ true }
                                onPressDeleteButton={ () => handleGoTo('/(app)/(tabs)/preaching/publisher/delete-lesson-modal') }

                                editButton={ selectedCourse.state === courseStates.ACTIVE }
                                onPressEditButton={ () => handleGoTo('/(app)/(tabs)/preaching/publisher/add-or-edit-lesson') }
                            />
                        </Header>
                    ),
                    title: translate('navigation.titles.courseLesson')
                }}
            />

            <Stack.Screen
                name="add-or-edit-return-visit"
                options={{
                    header: ({ options }) => (
                        <Header
                            showBackButton
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                        >
                            <HeaderButtons
                                editButton={ false }
                                deleteButton={ selectedReturnVisit.id !== '' }
                                onPressDeleteButton={ () => handleGoTo('/(app)/(tabs)/preaching/publisher/delete-return-visit-modal') }
                            />
                        </Header>
                    ),
                    title: addOrEditReturnVisitTitleNavigation
                }}
            />

            <Stack.Screen
                name="return-visit-detail"
                options={{
                    header: ({ options }) => (
                        <Header
                            showBackButton
                            showTitle
                            style={{ justifyContent: 'space-between' }}
                            title={ options.title }
                        >
                            <HeaderButtons
                                deleteButton={ true }
                                onPressDeleteButton={ () => handleGoTo('/(app)/(tabs)/preaching/publisher/delete-return-visit-modal') }

                                editButton={ true }
                                onPressEditButton={ () => handleGoTo('/(app)/(tabs)/preaching/publisher/add-or-edit-return-visit') }
                            />
                        </Header>
                    ),
                    title: returnVisitDetailModalTitle
                }}
            />

            <Stack.Screen
                name="report-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="finish-or-start-lesson-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="delete-lesson-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="return-visit-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="pass-to-course-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />

            <Stack.Screen
                name="delete-return-visit-modal"
                options={{
                    animation: 'fade',
                    contentStyle: { backgroundColor: 'transparent' },
                    headerShown: false,
                    presentation: 'transparentModal'
                }}
            />
        </Stack>
    );
}