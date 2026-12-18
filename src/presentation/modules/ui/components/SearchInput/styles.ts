import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, borderRadius, margins }) => ({
    searchInputContainer: {
        minWidth: '100%'
    },

    cleanBtn: {
        alignItems: 'center',
        borderRadius: borderRadius.rounded,
        justifyContent: 'center',
        padding: (margins.xs - 4)
    },

    cleanBtnWrapper: {
        borderRadius: borderRadius.rounded,
        overflow: 'hidden'
    }
}));