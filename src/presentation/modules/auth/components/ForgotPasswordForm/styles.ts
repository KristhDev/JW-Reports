import { StyleSheet } from 'react-native-unistyles';

export const styles = StyleSheet.create(({ fontSizes, margins }) => ({
    infoContainer: {
        marginBottom: margins.xl,
        marginTop: 0
    },

    paragraphText: {
        fontSize: (fontSizes.sm + 2),
        marginRight: 0,
        width: '100%'
    },

    signInLinkContainer: {
        marginBottom: margins.sm * 6
    }
}));
