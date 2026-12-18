import { StyleSheet } from 'react-native-unistyles';

/* Theme */
import { breakpoints } from '@theme/styles/breakpoints';
import { darkTheme, lightTheme } from '@theme/styles/themes';
import { AppBreakpoints, AppThemes } from '@theme/interfaces';

declare module 'react-native-unistyles' {
    export interface UnistylesBreakpoints extends AppBreakpoints {}
    export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
    themes: {
        dark: darkTheme,
        light: lightTheme
    },
    breakpoints,
    settings: {
        adaptiveThemes: true
    }
});
