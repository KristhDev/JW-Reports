import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
    formControlPadding: {
        paddingVertical: (margins.xs + 2)
    },

    messageInput: {
        minHeight: (sizes.sm * 8)
    },

    formSpacing: {
        marginBottom: margins.xl
    }
}));
