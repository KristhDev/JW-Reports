import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    buttonsContainer: {
        flex: 1,
        gap: margins.md,
        justifyContent: 'flex-end'
    }
}));
