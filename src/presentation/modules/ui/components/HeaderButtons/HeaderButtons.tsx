import { ReactNode, FC, useState } from 'react';
import { View } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter } from '@config/di';

/* Screens */
import { MonthPickerModal } from '../../screens';

/* Components */
import { Fab } from '../Fab';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { usePreaching } from '@preaching/hooks';

/* Interfaces */
import { HeaderButtonsProps } from './interfaces';

const UniFab = withUnistyles(Fab);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for displaying various buttons that will be in the
 * headers of the screens, they are sent the condition with which they will appear
 * and the action that will be performed.
 *
 * @param {HeaderButtonsProps} props
 * @return {ReactNode} Return jsx element to render header buttons
 */
export const HeaderButtons: FC<HeaderButtonsProps> = ({
    logoutButton = false,
    changeMonthButton = false,
    settingsButtons = false,

    editButton = false,
    onPressEditButton = () => {},

    deleteButton = false,
    onPressDeleteButton = () => {},
}): ReactNode => {
    const [ showMonthPicker, setShowMonthPicker ] = useState<boolean>(false);

    const router = useRouter();

    const { signOut } = useAuth();
    const { setSelectedDate, selectedDate } = usePreaching();

    /**
     * Updates the selected date and hides the month picker based on the provided value.
     *
     * @param {string} value - The value representing the selected month and year.
     * @return {void} This function does not return anything.
     */
    const handleSelectMonthYear = (value: string): void => {
        const newDate = timeAdapter.toDate(value);

        setSelectedDate(newDate);
        setShowMonthPicker(false);
    }

    return (
        <>
            <View style={{ flexDirection: 'row', flex: 1, gap: 2, alignItems: 'center' }}>
                { (logoutButton) && (
                    <UniFab
                        color={ 'transparent' }
                        icon={
                            <UniIonicons
                                name="log-out-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.button,
                                    size: (theme.fontSizes.lg + 2)
                                }) }
                            />
                        }
                        onPress={ signOut }
                        uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
                    />
                ) }

                { (changeMonthButton) && (
                    <UniFab
                        color={ 'transparent' }
                        icon={
                            <UniIonicons
                                name="calendar-outline"
                                size={ 28 }
                                style={{ marginBottom: 2 }}
                                uniProps={ (theme) => ({ color: theme.colors.button }) }
                            />
                        }
                        onPress={ () => setShowMonthPicker(true) }
                        uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
                    />
                ) }

                { (settingsButtons) && (
                    <UniFab
                        color={ 'transparent' }
                        icon={
                            <UniIonicons
                                name="settings-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.button,
                                    size: (theme.fontSizes.lg - 2)
                                }) }
                            />
                        }
                        onPress={ () => router.navigate('/(app)/settings') }
                        uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
                    />
                ) }

                { (editButton) && (
                    <UniFab
                        color={ 'transparent' }
                        icon={
                            <UniIonicons
                                name="create-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.button,
                                    size: (theme.fontSizes.lg - 2)
                                }) }
                            />
                        }
                        onPress={ onPressEditButton }
                        uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
                    />
                ) }

                { (deleteButton) && (
                    <UniFab
                        color={ 'transparent' }
                        icon={
                            <UniIonicons
                                name="trash-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.button,
                                    size: (theme.fontSizes.lg - 2)
                                }) }
                            />
                        }
                        onPress={ onPressDeleteButton }
                        uniProps={ (theme) => ({ touchColor: theme.colors.buttonTransparent }) }
                    />
                ) }
            </View>

            <MonthPickerModal
                isOpen={ showMonthPicker }
                monthDate={ timeAdapter.toISOString(selectedDate) }
                onClose={ () => setShowMonthPicker(false) }
                onConfirm={ handleSelectMonthYear }
            />
        </>
    );
}
