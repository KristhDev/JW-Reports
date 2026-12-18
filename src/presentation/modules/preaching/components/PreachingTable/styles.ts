import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors }) => ({
    table: {
        alignItems: 'center',
        borderColor: colors.background,
        borderWidth: 1
    },

    tableRow: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%'
    },

    tableCell: {
        backgroundColor: colors.tableRow,
        width: '17.5%'
    },

    tableCellWide: {
        backgroundColor: colors.tableRow,
        width: '32.5%'
    },

    tableFooterLabel: {
        backgroundColor: colors.tableFooter,
        width: '35%'
    },

    tableFooterValue: {
        backgroundColor: colors.tableFooter,
        width: '65%'
    }
}));