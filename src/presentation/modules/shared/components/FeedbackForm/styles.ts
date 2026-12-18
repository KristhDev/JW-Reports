import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    formControlPadding: {
        paddingVertical: (margins.xs + 2)
    },

    messageInput: {
        minHeight: (margins.sm * 10)
    },

    formSpacing: {
        marginBottom: margins.xl
    }
}));
