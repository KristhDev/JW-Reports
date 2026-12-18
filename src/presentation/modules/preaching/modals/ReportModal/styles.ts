import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ borderRadius, colors, fontSizes, margins }) => ({
    reportModal: {
        backgroundColor: colors.modal,
        borderRadius: borderRadius.sm,
        padding: margins.md,
        width: '100%'
    },

    reportModalInfo: {
        color: colors.modalText,
        fontSize: (fontSizes.sm + 2),
        fontWeight: 'bold'
    },

    reportTitle: {
        color: colors.text,
        fontSize: (fontSizes.sm + 4),
        fontWeight: 'bold'
    },

    reportSection: {
        marginTop: margins.xl
    },

    reportText: {
        color: colors.text,
        fontSize: (fontSizes.sm + 1),
    },

    reportTextValue: {
        color: colors.modalText,
        fontSize: (fontSizes.sm + 1),
    },

    reportLabelSpacing: {
        marginBottom: (margins.sm - 4)
    },

    ministryRow: {
        flexDirection: 'row',
        gap: margins.lg,
        paddingVertical: margins.xs
    },

    hoursLdcContainer: {
        flexDirection: 'column',
        marginTop: (margins.sm - 4)
    },

    controlPadding: {
        paddingVertical: margins.xs + 2
    },

    commentInput: {
        maxHeight: fontSizes.xxl * 3,
        minHeight: fontSizes.xxl * 2,
        textAlignVertical: 'top'
    },

    restMinsText: {
        color: colors.modalText,
        fontSize: fontSizes.sm,
        marginTop: margins.sm
    }
}));
