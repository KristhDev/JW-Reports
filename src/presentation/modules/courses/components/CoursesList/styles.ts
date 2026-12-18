import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    itemContainer: {
        marginHorizontal: margins.xs
    },

    listContent: {
        paddingBottom: 100
    },

    listHeader: {
        alignSelf: 'flex-start'
    },

    separator: {
        height: (margins.xs - 4)
    }
}));
