import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    centeredPlaceholder: {
        marginVertical: 63.75
    },

    lessonTitleContainer: {
        marginBottom: margins.sm,
        paddingHorizontal: (margins.xs - 4)
    },

    returnVisitTitleContainer: {
        marginBottom: margins.sm,
        paddingHorizontal: (margins.xs - 4),
        paddingTop: margins.lg
    }
}));
