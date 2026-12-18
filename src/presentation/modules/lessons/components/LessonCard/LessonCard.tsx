import { ReactNode, FC, memo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { DropdownMenu, DropdownMenuItem, Fab } from '@ui/components';

/* Hooks */
import { useLessons } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { LessonCardProps } from './interfaces';

/* Utils */
import { Characters } from '@domain/utils';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);
const UniPressable = withUnistyles(Pressable);

/**
 * This component is responsible for rendering part of the information of a
 * lesson in the form of a card.
 *
 * @param {LessonCardProps} props { lesson: Lesson, onDelete: () => void, onFinish: () => void } - This is a props
 * to functionality of the component
 * - lesson: This is a lesson object that render in the card
 * - onDelete: This is a function to delete the lesson
 * - onFinish: This is a function to finish the lesson
 * @return {ReactNode} rendered component to show the lesson
 */
const LessonCardComponent: FC<LessonCardProps> = ({
    lesson,
    onNavigateDetail,
    onNavigateEdit,
    onClick,
    onDelete,
    onFinish
}): ReactNode => {
    const [ isOpen, setIsOpen ] = useState<boolean>(false);

    const { setSelectedLesson } = useLessons();
    const { translate } = useTranslation();

    const nextVisit = translate('dates.lessonTo', { date: timeAdapter.format(lesson.nextLesson, timeAdapter.formats.LOCALE_LONG_DATE) });
    const classTaught = translate('cards.lessons.status.taught');

    const reprogramOrFinish = (lesson.done)
        ? translate('cards.lessons.actions.reprogram')
        : translate('cards.lessons.actions.finishLesson');

    /**
     * When the user clicks on a lesson, the lesson is set as the selected lesson and the user is
     * navigated to the LessonDetailScreen.
     *
     * @return {void} This function does not return any value.
     */
    const handleLessonDetail = (): void => {
        setSelectedLesson(lesson);
        onClick && onClick();
        onNavigateDetail();
    }

    /**
     * When the user clicks the edit button, close the modal, set the selected lesson to the current
     * lesson, and navigate to the AddOrEditLessonScreen.
     *
     * @return {void} This function does not return any value.
     */
    const handleEdit = (): void => {
        setIsOpen(false);
        setSelectedLesson(lesson);
        onNavigateEdit();
    }

    /**
     * The function takes a function as an argument and calls it.
     *
     * @param onSelect - () => void
     * @return {void} This function does not return any value.
     */
    const handleSelect = (onSelect: () => void): void => {
        setIsOpen(false);
        onSelect();
    }

    const generateMenuItems = (): DropdownMenuItem[] => {
        let items: DropdownMenuItem[] = [];

        if (!lesson.done) {
            items.push({ label: translate('forms.actions.edit'), onPress: handleEdit });
        }

        items.push(
            { label: reprogramOrFinish, onPress: () => handleSelect(onFinish) },
            { label: translate('forms.actions.delete'), onPress: () => handleSelect(onDelete) }
        );

        return items;
    }

    return (
        <UniPressable
            onPress={ handleLessonDetail }
            style={ styles.pressable }
            testID="lesson-card-pressable"
            uniProps={ (theme) => ({
                android_ripple: {
                    color: theme.colors.buttonTransparent,
                    foreground: true
                }
            }) }
        >
            <View style={ styles.cardContainer }>

                {/* Lesson status  */}
                <Text
                    style={ styles.textDate }
                    testID="lesson-card-status-text"
                >
                    { (lesson.done) ? classTaught : nextVisit }
                </Text>

                {/* Text */}
                <Text
                    style={ styles.textDescription }
                    testID="lesson-card-description-text"
                >
                    { Characters.truncate(lesson.description, 200) }
                </Text>

                <UniFab
                    color="transparent"
                    icon={
                        <UniIonicons
                            name="ellipsis-vertical"
                            uniProps={ (theme) => ({
                                color: theme.colors.button,
                                size: (theme.fontSizes.md - 3)
                            }) }
                        />
                    }
                    onPress={ () => setIsOpen(true) }
                    style={ themeStyles.menuButton }
                    uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
                />

                {/* Menu context */}
                <DropdownMenu
                    items={ generateMenuItems() }
                    onClose={ () => setIsOpen(false) }
                    open={ isOpen }
                />
            </View>
        </UniPressable>
    );
}

export const LessonCard = memo(LessonCardComponent);