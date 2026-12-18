import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    containerSpacing: {
        paddingBottom: margins.xl
    },

    descriptionInput: {
        minHeight: margins.sm * 9
    },

    multilineControl: {
        alignItems: 'flex-end',
        paddingVertical: margins.xs + 2
    }
}));
