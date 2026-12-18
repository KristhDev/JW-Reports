import { ReactNode, FC, memo, useCallback, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { DropdownMenu, DropdownMenuItem, Fab } from '@ui/components';

/* Hooks */
import { useRevisits } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { RevisitCardProps } from './interfaces';

/* Utils */
import { Characters } from '@domain/utils';

/* Styles */
import { styles } from './styles';
import { themeStyles } from '@theme/styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);
const UniPressable = withUnistyles(Pressable);

const RevisitCardComponent: FC<RevisitCardProps> = ({
    onDelete,
    onNavigateDetail,
    onNavigateEdit,
    onPass,
    onRevisit,
    revisit
}): ReactNode => {
    const [ isOpen, setIsOpen ] = useState<boolean>(false);

    const { setSelectedRevisit } = useRevisits();
    const { translate } = useTranslation();

    const nextVisit = translate('dates.visit', { date: timeAdapter.format(revisit.nextVisit, timeAdapter.formats.LOCALE_LONG_DATE) });
    const visitDone = translate('cards.revisits.status.done');

    const returnOrMarkLabel = (revisit.done) 
        ? translate('cards.revisits.actions.returnToVisit') 
        : translate('cards.revisits.actions.markAsVisited');

    /**
     * When the user clicks on a revisit, set the selected revisit to the revisit that was clicked on
     * and navigate to the RevisitDetailScreen.
     *
     * @return {void} This function does not return any value.
     */
    const handleRevisitDetail = useCallback((): void => {
        setSelectedRevisit(revisit);
        onNavigateDetail();
    }, [ revisit, onNavigateEdit ])

    /**
     * When the user clicks the edit button, the modal closes, the selected revisit is set to the
     * current revisit, and the user is navigated to the AddOrEditRevisitScreen.
     *
     * @return {void} This function does not return any value.
     */
    const handleEdit = useCallback((): void => {
        setIsOpen(false);
        setSelectedRevisit(revisit);
        onNavigateEdit();
    }, [ revisit, onNavigateEdit ]);

    /**
     * The function takes a function as an argument and returns a function that calls the argument
     * function.
     *
     * @param {() => void} onAction - The function to call when the user clicks the action button.
     * @return {void} This function does not return any value.
     */
    const handleAction = useCallback((onAction: () => void): void => {
        setIsOpen(false);
        onAction();
    }, []);

    const generateMenuItems = (): DropdownMenuItem[] => {
        let items: DropdownMenuItem[] = [
            { label: translate('forms.actions.edit'), onPress: handleEdit },
            { label: returnOrMarkLabel, onPress: () => handleAction(onRevisit) },
            { label: translate('cards.revisits.actions.proceedToBibleCourse'), onPress: () => handleAction(onPass) },
            { label: translate('forms.actions.delete'), onPress: () => handleAction(onDelete) }
        ];

        return items;
    }

    return (
        <UniPressable
            uniProps={ (theme) => ({
                android_ripple: {
                    color: theme.colors.buttonTransparent,
                    foreground: true
                }
            }) }
            onPress={ handleRevisitDetail }
            style={ styles.pressable }
            testID="revisit-card-pressable"
        >
            <View style={ styles.cardContainer }>

                {/* Revisit status or date for next visit */}
                <Text
                    style={ styles.textDate }
                    testID="revisit-card-next-visit-text"
                >
                    { (revisit.done) ? visitDone : nextVisit }
                </Text>

                {/* Text person name */}
                <Text
                    style={ styles.textName }
                    testID="revisit-card-person-name-text"
                >
                    { revisit.personName }
                </Text>

                {/* Text about person */}
                <Text
                    style={ styles.textDescription }
                    testID="revisit-card-about-text"
                >
                    { Characters.truncate(revisit.about, 200) }
                </Text>

                <UniFab
                    icon={
                        <UniIonicons
                            name="ellipsis-vertical"
                            uniProps={ (theme) => ({
                                color: theme.colors.button,
                                size: theme.fontSizes.md - 3
                            }) }
                        />
                    }
                    onPress={ () => setIsOpen(true) }
                    style={ themeStyles.menuButton }
                    uniProps={ (theme) => ({
                        color: 'transparent',
                        touchColor: theme.colors.buttonTransparent
                    }) }
                />

                {/* Context menu */}
                <DropdownMenu 
                    items={ generateMenuItems() }
                    onClose={ () => setIsOpen(false) }
                    open={ isOpen }
                />
                    
            </View>
        </UniPressable>
    );
}

export const RevisitCard = memo(RevisitCardComponent);