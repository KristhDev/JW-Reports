import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }) => ({
    modalTitle: {
        color: colors.text,
        fontSize: (fontSizes.sm + 2),
        fontWeight: 'bold',
        marginBottom: margins.md
    },

    modalSection: {
        marginBottom: margins.sm
    },

    sectionLabel: {
        color: colors.text,
        fontSize: (fontSizes.sm + 1)
    },

    sectionValue: {
        color: colors.modalText,
        fontSize: (fontSizes.sm + 1)
    },

    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: margins.md
    },

    okButtonContainer: {
        minWidth: 0,
        paddingHorizontal: (margins.xs + 4)
    },

    okButtonText: {
        color: colors.button,
        fontSize: fontSizes.sm
    }
}));
