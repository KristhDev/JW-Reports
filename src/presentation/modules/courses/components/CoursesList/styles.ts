import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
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
        height: (sizes.xs - 4)
    }
}));
