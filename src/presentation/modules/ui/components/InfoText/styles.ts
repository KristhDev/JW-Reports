import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, margins, fontSizes }) => ({
    container: {
        padding: margins.sm
    },

    text: {
        color: colors.icon,
        fontSize: (fontSizes.sm + 1),
        textAlign: 'center'
    }
}));