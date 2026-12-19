import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins, sizes }) => ({
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: margins.xs + 4
    },

    modalInputContainer: {
        paddingHorizontal: margins.sm,
        paddingVertical: margins.xs,
    },

    modalInput: {
        flex: 0,
        fontSize: fontSizes.xl,
        padding: 0,
        paddingLeft: 0,
        textAlign: 'center'
    },

    modalButtonContainer: {
        height: sizes.xl,
        minWidth: 0,
        paddingHorizontal: 0,
        paddingVertical: 0,
        width: sizes.xl,
    },

    hourSeparator: {
        color: colors.inputText,
        fontSize: fontSizes.lg,
        fontWeight: 'bold'
    },

    modalLabelSpacing: {
        marginBottom: margins.xl
    },

    controlGap: {
        gap: (margins.xs + 4)
    },

    timeButtonPressable: {
        marginLeft: margins.sm
    }
}));