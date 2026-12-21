import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }) => ({
    copyrightText: {
        color: colors.icon,
        fontSize: fontSizes.sm - 2,
        padding: margins.sm
    },

    noBorderBottom: {
        borderBottomWidth: 0
    }
}));
