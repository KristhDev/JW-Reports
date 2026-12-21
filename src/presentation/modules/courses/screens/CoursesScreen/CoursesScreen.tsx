import type { ReactNode } from 'react';

import { withUnistyles } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Components */
import { CoursesList } from '../../components';
import { Fab } from '@ui/components';

/* Hooks */
import { useCourses } from '../../hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This screen is responsible for grouping the components to show
 * a list of courses according to a filter.
 *
 * @param {CoursesProps} { route: RouteProp } - This is a params of TopTabNavigation
 * @return {ReactNode} rendered component to show list of courses
 */
const CoursesScreen = (): ReactNode => {
    const router = useRouter();

    const { clearSelectedCourse } = useCourses();

    /**
     * The function handleNavigate is a function that takes no parameters and returns nothing.
     * It calls the clearSelectedCourse function and then navigates to the add-or-edit screen.
     *
     * @return {void} This function does not return anything.
     */
    const handleNavigate = (): void => {
        clearSelectedCourse();
        router.navigate('/(app)/(tabs)/courses/add-or-edit');
    }

    return (
        <>
            <CoursesList />

            <UniFab
                icon={
                    <UniIonicons
                        name="add-circle-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.xl
                        }) }
                    />
                }
                onPress={ handleNavigate }
                style={ themeStyles.fabBottomRight }
                uniProps={ (theme) => ({
                    color: theme.colors.button,
                    touchColor: 'rgba(0, 0, 0, 0.15)'
                }) }
            />
        </>
    );
}

export default CoursesScreen;
