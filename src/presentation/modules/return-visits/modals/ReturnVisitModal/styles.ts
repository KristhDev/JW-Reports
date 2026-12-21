import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins, sizes }) => ({
    aboutInput: {
        minHeight: sizes.sm * 10
    },

    controlPadding: {
        paddingVertical: margins.xs + 2
    }
}));
