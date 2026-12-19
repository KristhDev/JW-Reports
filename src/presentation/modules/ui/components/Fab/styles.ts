import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ borderRadius, sizes }) => ({
    fabView: {
        borderRadius: borderRadius.rounded,
        height: sizes.xxl,
        width: sizes.xxl,
        zIndex: 999
    },

    fab: {
        alignItems: 'center',
        borderRadius: borderRadius.rounded,
        height: '100%',
        justifyContent: 'center',
        width: '100%',
    }
}));