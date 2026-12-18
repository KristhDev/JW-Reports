import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }) => ({
    container: {
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: margins.xl,
        width: '100%',
    },

    checkbox: (isChecked: boolean) => ({
        alignItems: 'center',
        backgroundColor: (isChecked) ? colors.button : 'transparent',
        borderColor: (isChecked) ? colors.button : colors.text,
        borderRadius: 4,
        borderWidth: 2,
        height: 20,
        justifyContent: 'center',
        width: 20
    }),

    text: {
        color: colors.text,
        fontSize: (fontSizes.sm + 2),
        paddingLeft: margins.sm,
        textAlign: 'left',
    }
}));