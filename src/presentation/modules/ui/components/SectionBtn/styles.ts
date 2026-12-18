import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }) => ({
    pressable: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: margins.md,
        justifyContent: 'space-between',
        padding: margins.sm,
    },

    text: {
        color: colors.text,
        fontSize: fontSizes.sm,
    },

    subText: {
        color: colors.icon,
        fontSize: (fontSizes.sm - 2),
    }
}));