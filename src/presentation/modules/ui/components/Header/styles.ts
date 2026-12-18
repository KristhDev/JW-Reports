import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors, fontSizes, margins }, { insets }) => ({
    container: {
        alignItems: 'center',
        backgroundColor: colors.header,
        flexDirection: 'row',
        height: fontSizes.xxl + fontSizes.xs + margins.xs + insets.top,
        padding: margins.xs,
        paddingTop: margins.xs + insets.top
    },

    headerTitleContainer: {
        alignItems: 'center',
        flex: 1,
        flexDirection: 'row',
    },

    headerTitleTextContainer: {
        flex: 1,
        marginLeft: margins.xs,
        maxWidth: '80%'
    },

    headerTitle: {
        color: colors.text,
        fontSize: fontSizes.sm + 4,
        fontWeight: '500',
    },

    headerSubtitle: {
        color: colors.modalText,
        fontSize: fontSizes.sm - 2,
    },
}));