import { ReactNode, FC } from 'react';
import { Pressable, Text, useWindowDimensions } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Interfaces */
import { TabBarBtnProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniPressable = withUnistyles(Pressable);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for displaying a button for the navigation bar.
 *
 * @param {TabBarBtnProps} props
 * @return {ReactNode} Return jsx element to render tab bar btn of navigation
 */
export const TabBarBtn: FC<TabBarBtnProps> = ({ active, color, iconName, onLongPress, onPress, title, totalTabs }): ReactNode => {
    const { width } = useWindowDimensions();

    return (
        <UniPressable
            onPress={ onPress }
            onLongPress={ onLongPress }
            style={ styles.pressable }
            uniProps={ (theme) => ({
                android_ripple: {
                    color: (active) ? theme.colors.buttonTranslucent : theme.colors.buttonTransparent,
                    borderless: true,
                    radius: width / (totalTabs * 2)
                }
            }) }
        >
            <>
                <UniIonicons
                    color={ color }
                    name={ iconName as any }
                    uniProps={ (theme) => ({ size: theme.fontSizes.icon }) }
                />

                <Text style={ styles.tabText(color) }>
                    { title }
                </Text>
            </>
        </UniPressable>
    );
}
