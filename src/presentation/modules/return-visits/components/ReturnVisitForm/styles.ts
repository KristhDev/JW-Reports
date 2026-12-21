import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
    aboutInput: {
        minHeight: sizes.sm * 9
    },

    addressInput: {
        minHeight: sizes.sm * 6
    },

    containerSpacing: {
        paddingBottom: margins.xl
    },

    multilineControl: {
        paddingVertical: margins.xs + 2,
        alignItems: 'flex-end'
    }
}));
