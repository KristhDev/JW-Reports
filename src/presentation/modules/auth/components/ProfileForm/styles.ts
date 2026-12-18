import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }, { insets }) => ({
    hoursField: {
        marginBottom: 0,
        marginTop: margins.sm
    },

    checkboxSpacing: {
        marginBottom: 0,
        marginTop: margins.md
    },

    submitButton: {
        marginBottom: insets.top,
        marginTop: margins.xl
    }
}));
