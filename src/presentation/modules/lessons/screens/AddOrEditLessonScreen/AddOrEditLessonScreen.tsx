import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Components */
import { LessonForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useLessons } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

/**
 * This screen is responsible for grouping the components
 * to add or edit a lesson.
 *
 * @return {ReactNode} rendered component to show form to add or edit a lesson
 */
const AddOrEditLessonScreen = (): ReactNode => {
    const { selectedLesson } = useLessons();
    const { translate } = useTranslation();

    const title = (selectedLesson.id === '')
        ? translate('screens.lessons.titles.addLesson')
        : translate('screens.lessons.titles.editLesson');

    return (
        <KeyboardAwareScrollView
            contentContainerStyle={{ flexGrow: 1 }}
        >
            <View style={[ themeStyles.screenContainer, styles.screenContainer ]}>
                <Title
                    containerStyle={ themeStyles.titleContainer }
                    textStyle={ themeStyles.screenTitleMd }
                    text={ title }
                />

                <LessonForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default AddOrEditLessonScreen;