import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }) => ({
    tableCell: {
        backgroundColor: colors.tableHeader,
        borderColor: colors.background,
        borderWidth: 1,
        height: 60,
        justifyContent: 'center',
    },

    tableCellText: {
        color: colors.white,
        fontSize: fontSizes.sm,
        marginLeft: (margins.xs + 2)
    }
}));
