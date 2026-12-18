import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ borderRadius, fontSizes }) => ({
    pressable: {
        alignItems: 'center',
        borderRadius: borderRadius.xxl,
        flex: 1,
        height: 100,
        justifyContent: 'center'
    },

    tabText: (color?: string) => ({
        color,
        fontSize: (fontSizes.xs + 4)
    })
}));