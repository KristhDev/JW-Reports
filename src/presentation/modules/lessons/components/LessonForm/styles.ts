import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
    containerSpacing: {
        paddingBottom: margins.xl
    },

    descriptionInput: {
        minHeight: sizes.sm * 9
    },

    multilineControl: {
        alignItems: 'flex-end',
        paddingVertical: margins.xs + 2
    }
}));
