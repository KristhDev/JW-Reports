import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    aboutInput: {
        minHeight: margins.sm * 10
    },

    controlPadding: {
        paddingVertical: margins.xs + 2
    }
}));
