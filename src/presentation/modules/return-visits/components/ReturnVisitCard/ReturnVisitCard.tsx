import { ReactNode, FC, memo, useCallback, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Components */
import { DropdownMenu, DropdownMenuItem, Fab } from '@ui/components';

/* Hooks */
import { useReturnVisits } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { ReturnVisitCardProps } from './interfaces';

/* Utils */
import { Characters } from '@domain/utils';

/* Styles */
import { styles } from './styles';
import { themeStyles } from '@theme/styles';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);
const UniPressable = withUnistyles(Pressable);

const ReturnVisitCardComponent: FC<ReturnVisitCardProps> = ({
    onDelete,
    onNavigateDetail,
    onNavigateEdit,
    onPass,
    onReturnVisit,
    returnVisit
}): ReactNode => {
    const [ isOpen, setIsOpen ] = useState<boolean>(false);

    const { setSelectedReturnVisit } = useReturnVisits();
    const { translate } = useTranslation();

    const nextVisit = translate('dates.visit', { date: timeAdapter.format(returnVisit.nextVisit, timeAdapter.formats.LOCALE_LONG_DATE) });
    const visitDone = translate('cards.returnVisits.status.done');

    const returnOrMarkLabel = (returnVisit.done) 
        ? translate('cards.returnVisits.actions.returnToVisit') 
        : translate('cards.returnVisits.actions.markAsVisited');

    /**
     * When the user clicks on a return visit, set the selected return visit to the return visit that was clicked on
     * and navigate to the ReturnVisitDetailScreen.
     *
     * @return {void} This function does not return any value.
     */
    const handleReturnVisitDetail = useCallback((): void => {
        setSelectedReturnVisit(returnVisit);
        onNavigateDetail();
    }, [ returnVisit, onNavigateEdit ])

    /**
     * When the user clicks the edit button, the modal closes, the selected return visit is set to the
     * current return visit, and the user is navigated to the AddOrEditReturnVisitScreen.
     *
     * @return {void} This function does not return any value.
     */
    const handleEdit = useCallback((): void => {
        setIsOpen(false);
        setSelectedReturnVisit(returnVisit);
        onNavigateEdit();
    }, [ returnVisit, onNavigateEdit ]);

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
            { label: returnOrMarkLabel, onPress: () => handleAction(onReturnVisit) },
            { label: translate('cards.returnVisits.actions.proceedToBibleCourse'), onPress: () => handleAction(onPass) },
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
            onPress={ handleReturnVisitDetail }
            style={ styles.pressable }
            testID="return-visit-card-pressable"
        >
            <View style={ styles.cardContainer }>

                {/* ReturnVisit status or date for next visit */}
                <Text
                    style={ styles.textDate }
                    testID="return-visit-card-next-visit-text"
                >
                    { (returnVisit.done) ? visitDone : nextVisit }
                </Text>

                {/* Text person name */}
                <Text
                    style={ styles.textName }
                    testID="return-visit-card-person-name-text"
                >
                    { returnVisit.personName }
                </Text>

                {/* Text about person */}
                <Text
                    style={ styles.textDescription }
                    testID="return-visit-card-about-text"
                >
                    { Characters.truncate(returnVisit.about, 200) }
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

export const ReturnVisitCard = memo(ReturnVisitCardComponent);