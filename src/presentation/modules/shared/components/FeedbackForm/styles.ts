import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
    formControlPadding: {
        paddingVertical: (margins.xs + 2)
    },

    messageInput: {
        minHeight: (sizes.sm * 10)
    },

    formSpacing: {
        marginBottom: margins.xl
    }
}));
