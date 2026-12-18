import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    headerContainer: {
        paddingBottom: margins.md,
        paddingHorizontal: margins.xs,
        width: '100%'
    },

    listHeader: {
        alignSelf: 'flex-start'
    },

    separator: {
        height: (margins.xs - 4)
    },

    titleContainer: {
        marginBottom: margins.sm,
        marginTop: margins.xs
    }
}));
