import { ReactNode, useEffect } from 'react';
import { useNavigation, useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Components */
import { LessonsList } from '../../components';
import { Fab } from '@ui/components';

/* Hooks */
import { useLessons } from '../../hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This screen is responsible for grouping the components to show
 * a list of lessons.
 *
 * @return {ReactNode} rendered component to show list of lessons
 */
const LessonsScreen = (): ReactNode => {
    const navigation = useNavigation();
    const router = useRouter();

    const { clearSelectedLesson } = useLessons();

    /**
     * Navigate to the add or edit lesson screen.
     *
     * @return {void} This function does not return anything
     */
    const handleNavigate = (): void => {
        router.navigate('/(app)/(tabs)/courses/lessons/add-or-edit');
    }

    useEffect(() => {
        const focusUnsubscribe = navigation.addListener('focus', () => {
            clearSelectedLesson();
        });

        return focusUnsubscribe;
    }, []);

    return (
        <>
            <LessonsList />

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

export default LessonsScreen;
