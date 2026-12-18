import { ReactNode, FC } from 'react';
import { View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';

/* Components */
import { TabBarBtn } from '../TabBarBtn';

/* Hooks */
import { useUI } from '../../hooks';

/* Styles */
import { styles } from './styles';

/**
 * This component is responsible for displaying a custom navigation bar
 * for the app
 *
 * @param {BottomTabBarProps} props { state, descriptors, emitter, navigateToTab } - This is the
 * props for functionality of the component
 * @return {ReactNode} Return jsx element to render tab bar of navigation
 */
export const TabBar: FC<BottomTabBarProps> = ({ state, descriptors, emitter, navigateToTab }): ReactNode => {
    const { keyboard } = useUI();
    const icons = [ 'home-outline', 'briefcase-outline', 'book-outline' ];

    /**
     * Emits a 'tabLongPress' event for the specified tab, when a tab is
     * long pressed.
     *
     * @param {string} key - The key identifying the target tab.
     * @return {void} This function does not return anything.
     */
    const handleLongPress = (key: string): void => {
        emitter.emit({ type: 'tabLongPress', target: key });
    }

    /**
     * This function returns the tint color of the icon in the tab bar.
     * If the index is equal to the current state.index, the function returns
     * the tabBarActiveTintColor, otherwise it returns the tabBarInactiveTintColor.
     * If the tintColor is not defined, the function returns undefined.
     * @param {number} index - The index of the tab bar icon.
     * @return {string | undefined} The tint color of the icon in the tab bar.
     */
    const handleGetTintColor = (index: number): string | undefined => {
        const color = (state.index === index)
            ? descriptors[state.routes[index].key]?.options.tabBarActiveTintColor
            : descriptors[state.routes[index].key]?.options.tabBarInactiveTintColor;

        return color as string | undefined;
    }

    if (keyboard.isVisible) return (<></>);

    return (
        <View style={ styles.container }>
            <View style={ styles.tabs }>
                { state.routes.map((route, index) => (
                    <TabBarBtn
                        active={ state.index === index }
                        color={ handleGetTintColor(index) }
                        iconName={ icons[index] }
                        key={ route.key }
                        onLongPress={ () => handleLongPress(route.key) }
                        onPress={ () => navigateToTab(route.key) }
                        title={ descriptors[route.key]?.options.title || '' }
                        totalTabs={ state.routes.length }
                    />
                )) }
            </View>
        </View>
    );
}