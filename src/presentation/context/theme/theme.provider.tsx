import { FC, PropsWithChildren, useEffect, useMemo, useState } from 'react';
import { Appearance } from 'react-native';
import { UnistylesRuntime, useUnistyles } from 'react-native-unistyles';
import { NavigationBar } from 'expo-navigation-bar';

/* Adapters */
import { storageAdapter } from '@config/di';

/* Constants */
import { storageKeys } from '@application/constants';
import { themes } from '@domain/constants';

/* Context */
import ThemeContext from './theme.context';

/* Types */
import type { Theme } from '@domain/types';

/**
 * A function that sets the theme, and then sets the selected theme, and then sets the colors, and
 * then sets the isLoaded theme.
 *
 * @param {Theme} theme - Theme - this is the theme that the user has selected.
 * @return {Promise<void>} This function does not return anything.
 */
const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
    const { theme } = useUnistyles();

    const [ themeState, setThemeState ] = useState<Theme>((UnistylesRuntime.themeName || themes.DEFAULT) as Theme);
    const [ selectedTheme, setSelectedTheme ] = useState<Theme | 'default'>(themes.DEFAULT);

    /**
     * Sets the theme for the application.
     *
     * @param {Theme | 'default'} theme - The theme to set. If 'default', the theme will be set based on the color scheme.
     * @return {Promise<void>} - A promise that resolves when the theme is set.
     */
    const setTheme = async (theme: Theme | 'default'): Promise<void> => {
        let userTheme = theme;
        if (userTheme === themes.DEFAULT) {
            UnistylesRuntime.setAdaptiveThemes(true);
            userTheme = (UnistylesRuntime.colorScheme === themes.DARK ? themes.DARK : themes.LIGHT) as Theme;
        } else {
            UnistylesRuntime.setAdaptiveThemes(false);
            UnistylesRuntime.setTheme(userTheme as Theme);
        }

        setThemeState(userTheme as Theme);
        setSelectedTheme(theme);
        NavigationBar.setStyle(userTheme === themes.DARK ? themes.LIGHT : themes.DARK);

        storageAdapter.setItem(storageKeys.THEME, theme);
    }

    const store = useMemo(() => ({
        state: { theme: themeState, selectedTheme },
        setTheme
    }), [ theme, selectedTheme ]);

    useEffect(() => {
        const unSubscribeTheme = Appearance.addChangeListener(({ colorScheme }) => {
            if (selectedTheme === themes.DEFAULT) return;
            setTheme(colorScheme as Theme);
        });

        return () => {
            unSubscribeTheme.remove();
        }
    }, []);

    useEffect(() => {
        const theme = storageAdapter.getItem(storageKeys.THEME);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTheme(theme as Theme || themes.DEFAULT);
    }, []);

    return (
        <ThemeContext.Provider value={ store }>
            { children }
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;
