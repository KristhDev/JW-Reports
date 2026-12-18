import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    aboutInput: {
        minHeight: margins.sm * 9
    },

    addressInput: {
        minHeight: margins.sm * 6
    },

    containerSpacing: {
        paddingBottom: margins.xl
    },

    multilineControl: {
        paddingVertical: margins.xs + 2,
        alignItems: 'flex-end'
    }
}));
