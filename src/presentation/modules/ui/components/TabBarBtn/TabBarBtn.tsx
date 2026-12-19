import { ReactNode, FC, useState, useMemo } from 'react';
import { LayoutChangeEvent, Pressable, Text } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Interfaces */
import { TabBarBtnProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniPressable = withUnistyles(Pressable);
const UniIonicons = withUnistyles(Ionicons);

const MIN_RIPPLE_RADIUS = 24;

/**
 * This component is responsible for displaying a button for the navigation bar.
 *
 * @param {TabBarBtnProps} props
 * @return {ReactNode} Return jsx element to render tab bar btn of navigation
 */
export const TabBarBtn: FC<TabBarBtnProps> = ({ active, color, iconName, onLongPress, onPress, title }): ReactNode => {
    const [ size, setSize ] = useState({ width: 0, height: 0 });

    const radius = useMemo(() => {
        const calculated = Math.hypot(size.width, size.height) / 3.5;
        return Math.max(calculated, MIN_RIPPLE_RADIUS);
    }, [ size.width, size.height ]);

    const handleLayout = (event: LayoutChangeEvent): void => {
        const { width, height } = event.nativeEvent.layout;
        setSize((prev) => (prev.width === width && prev.height === height) ? prev : { width, height });
    }

    return (
        <UniPressable
            onLayout={ handleLayout }
            onLongPress={ onLongPress }
            onPress={ onPress }
            style={ styles.pressable }
            uniProps={ (theme) => ({
                android_ripple: {
                    color: (active) ? theme.colors.buttonTranslucent : theme.colors.buttonTransparent,
                    borderless: true,
                    radius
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
