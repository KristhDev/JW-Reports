import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    aboutInput: {
        minHeight: margins.sm * 10
    },

    addressInput: {
        minHeight: margins.sm * 5
    },

    containerSpacing: {
        paddingBottom: margins.xl
    },

    multilineControl: {
        alignItems: 'flex-end',
        paddingVertical: margins.xs + 2
    }
}));
