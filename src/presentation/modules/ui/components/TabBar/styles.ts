import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ colors }, { insets }) => ({
    container: {
        backgroundColor: colors.bottom,
        paddingBottom: insets.bottom,
        width: '100%'
    },

    tabs: {
        alignItems: 'center',
        flexDirection: 'row',
        height: 60,
        overflow: 'hidden',
        width: '100%'
    }
}));