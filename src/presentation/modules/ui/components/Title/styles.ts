import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, margins, fontSizes }) => ({
    titleContainer: {
        alignItems: 'flex-start',
        marginBottom: margins.xl,
        width: '100%'
    },

    title: {
        color: colors.titleText,
        fontSize: (fontSizes.xl - 2),
        fontWeight: 'bold'
    }
}));