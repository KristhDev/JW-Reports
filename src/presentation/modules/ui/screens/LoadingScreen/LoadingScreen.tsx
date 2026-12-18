import { ReactNode } from 'react';
import { Image, View } from 'react-native';
import { StatusBar, StatusBarStyle } from 'expo-status-bar';

import { DashLoader } from '@ui/components';

import { useTheme } from '@theme/hooks';

import { styles } from './styles';

const appIcon = require('../../../../../../assets/images/icon.png');

const LoadingScreen = (): ReactNode => {
    const { state: { theme } } = useTheme();

    const statusBarStyle: StatusBarStyle = (theme === 'dark') ? 'light' : 'dark';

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