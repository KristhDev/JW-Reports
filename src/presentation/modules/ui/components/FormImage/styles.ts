import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ margins }) => ({
    image: (height: number) => ({
        borderRadius: 5,
        height,
        width: '100%'
    }),

    actions: {
        flexDirection: 'row',
        marginTop: margins.sm,
        justifyContent: 'space-between',
        gap: margins.sm
    }
}));