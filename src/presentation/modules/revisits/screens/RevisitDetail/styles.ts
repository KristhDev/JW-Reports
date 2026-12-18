import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }) => ({
    imageText: {
        color: colors.modalText,
        fontSize: fontSizes.sm,
        marginTop: (margins.xs + 2)
    },

    revisitAgainSection: {
        flexDirection: 'row',
        gap: margins.xs
    }
}));