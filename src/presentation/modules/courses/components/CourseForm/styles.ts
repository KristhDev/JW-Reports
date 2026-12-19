import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
    aboutInput: {
        minHeight: sizes.sm * 10
    },

    addressInput: {
        minHeight: sizes.sm * 5
    },

    containerSpacing: {
        paddingBottom: margins.xl
    },

    multilineControl: {
        alignItems: 'flex-end',
        paddingVertical: margins.xs + 2
    }
}));
