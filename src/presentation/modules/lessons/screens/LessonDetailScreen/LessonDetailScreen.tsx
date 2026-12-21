import type { ReactNode } from 'react';

import { ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { InfoText, Link, Title } from '@ui/components';

/* Hooks */
import { useCourses } from '@courses/hooks';
import { useLessons } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Styles */
import { themeStyles } from '@theme/styles';

/**
 * This screen is responsible for grouping the components to
 * show the detail of a lesson.
 *
 * @return {ReactNode} rendered component to show detail of a lesson
 */
const LessonDetailScreen = (): ReactNode => {
    const router = useRouter();

    const { selectedCourse } = useCourses();
    const { selectedLesson } = useLessons();
    const { translate } = useTranslation();

    const title = translate('screens.lessons.titles.courseLessonWith', {
        person: selectedCourse.personName
    }).toUpperCase();

    const lessonStatus = (selectedLesson.done)
        ? translate('screens.lessons.status.taught')
        : translate('screens.lessons.status.toBeTaught');

    const lessonStatusText = translate('screens.lessons.labels.lessonStatus', {
        status: lessonStatus
    });

    const lessonStatusQuestion = (selectedLesson.done)
        ? translate('screens.lessons.questions.finish')
        : translate('screens.lessons.questions.reschedule');

    const analyzedText = (selectedLesson.done)
        ? translate('screens.lessons.labels.wasAnalyzed')
        : translate('screens.lessons.labels.itllAnalyzed');

    const nextVisit = timeAdapter.format(selectedLesson.nextLesson, timeAdapter.formats.LOCALE_LONG_DATE);

    return (
        <ScrollView
            contentContainerStyle={ themeStyles.scrollView }
            style={{ flex: 1 }}
        >

            {/* Title of detail */}
            <Title
                containerStyle={[ themeStyles.titleContainer, themeStyles.titleContainerCompact ]}
                text={ title }
                textStyle={ themeStyles.detailScreenTitle }
            />

            {/* Text publication */}
            <InfoText
                containerStyle={ themeStyles.publicationTextContainer }
                text={ selectedCourse.publication.toUpperCase() }
                textStyle={ themeStyles.publicationText }
            />

            {/* Lesson status */}
            <View style={ themeStyles.detailSection }>
                <Text
                    style={[ themeStyles.detailSubTitle, themeStyles.detailSubTitleFlush ]}
                    testID="lesson-detail-status-text"
                >
                    { lessonStatusText }
                </Text >

                <Link
                    onPress={ () => router.navigate('/(app)/(tabs)/courses/lessons/finish-or-start-lesson-modal') }
                    testID="lesson-detail-status-text-touchable"
                    textStyle={ themeStyles.sectionTextSize }
                >
                    { lessonStatusQuestion }
                </Link>
            </View>

            {/* Lesson description */}
            <View style={ themeStyles.detailSection }>
                <Text
                    style={ themeStyles.detailSubTitle }
                    testID="lesson-detail-description-subtitle"
                >
                    { analyzedText }
                </Text>

                <Text
                    style={ themeStyles.detailText }
                    testID="lesson-detail-description-text"
                >
                    { selectedLesson.description }
                </Text>
            </View>

            {/* Lesson create date */}
            <View style={ themeStyles.detailSection }>
                <Text style={ themeStyles.detailSubTitle }>
                    { translate('forms.labels.date') }
                </Text>

                <Text
                    style={ themeStyles.detailText }
                    testID="lesson-detail-next-visit-text"
                >
                    { nextVisit }
                </Text>
            </View>

            <View style={ themeStyles.createdAtContainer }>
                <Text
                    style={ themeStyles.createdAtText }
                    testID="lesson-detail-date-created-text"
                >
                    { timeAdapter.format(selectedLesson.createdAt, timeAdapter.formats.LOCALE_SHORT_DATE) }
                </Text>
            </View>
        </ScrollView>
    );
}

export default LessonDetailScreen;