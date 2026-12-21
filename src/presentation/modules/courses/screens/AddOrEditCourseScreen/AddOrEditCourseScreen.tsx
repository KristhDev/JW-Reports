import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { withUnistyles } from 'react-native-unistyles';

/* Components */
import { CourseForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useCourses } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniKeyboardAwareScrollView = withUnistyles(KeyboardAwareScrollView);

/**
 * This screen is responsible for grouping the components
 * to add or edit a course.
 *
 * @return {ReactNode} rendered component to show form to add or edit a course
 */
const AddOrEditCourseScreen = (): ReactNode => {
    const { selectedCourse } = useCourses();
    const { translate } = useTranslation();

    const title = translate('screens.courses.titles.course', {
        action: (selectedCourse.id === '')
            ? translate('forms.actions.add')
            : translate('forms.actions.edit')
    }).toUpperCase();

    return (
        <UniKeyboardAwareScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            uniProps={ (theme) => ({ bottomOffset: theme.margins.xl }) }
        >
            <View style={[ themeStyles.screenContainer, styles.screenContainer ]}>
                <Title
                    containerStyle={ themeStyles.titleContainer }
                    textStyle={ themeStyles.screenTitleMd }
                    text={ title }
                />

                <CourseForm />
            </View>
        </UniKeyboardAwareScrollView>
    );
}

export default AddOrEditCourseScreen;