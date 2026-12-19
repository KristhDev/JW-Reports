import { ReactNode } from 'react';
import { Image, View } from 'react-native';
import { StatusBar, StatusBarStyle } from 'expo-status-bar';

/* Constants */
import { themes } from '@domain/constants';

/* Components */
import { DashLoader } from '@ui/components';

/* Hooks */
import { useTheme } from '@theme/hooks';

/* Styles */
import { styles } from './styles';

const appIcon = require('../../../../../../assets/images/icon.png');

const LoadingScreen = (): ReactNode => {
    const { state: { theme } } = useTheme();

    const statusBarStyle: StatusBarStyle = (theme === themes.DARK) ? themes.LIGHT : themes.DARK;

    return (
        <View style={ styles.screen }>
            <StatusBar
                animated
                style={ statusBarStyle }
            />

            <Image
                source={ appIcon }
                style={ styles.logo }
            />

            <DashLoader
                dashItemWidth={ 32 }
                duration={ 5000 }
                width={ 160 }
            />
        </View>
    );
}

export default LoadingScreen;