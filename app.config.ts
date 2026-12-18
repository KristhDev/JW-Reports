import { ExpoConfig } from 'expo/config';
import { withSentry } from '@sentry/react-native/expo';
import withBuildProperties from 'expo-build-properties/plugin';
import withNavigationBar from 'expo-navigation-bar/plugin';
import withOneSignal from 'onesignal-expo-plugin/plugin';
import withSplashScreen from 'expo-splash-screen/plugin';

/* Package */
import { version } from './package.json';

const isWindows = process.platform === 'win32';

const appId = 'com.kristhdev.jwreports';

const colors = {
    androidIconBGColor: '#5B3C88',
    lightSplashScreenBGColor: '#FFFFFF',
    darkSplashScreenBGColor: '#121212'
}

const buildPropertiesConfig = withBuildProperties({ android: (isWindows) ? { cmakeVersion: '3.31.6' } : {}, });
const navigationBarConfig = withNavigationBar({ enforceContrast: false });

const splashScreenConfig = withSplashScreen({
    backgroundColor: colors.lightSplashScreenBGColor,
    dark: { backgroundColor: colors.darkSplashScreenBGColor },
    image: './assets/images/splash-icon.png',
    imageWidth: 200
});

const oneSignalConfig = withOneSignal({
    mode: 'development',
    smallIcons: [ './assets/notifications/ic_stat_onesignal_default.png' ],
    largeIcons: [ './assets/notifications/ic_onesignal_large_icon_default.png' ]
});

const baseConfig: ExpoConfig = {
    name: 'JW Reports',
    slug: 'jw-reports',
    owner: 'kristhdev',
    version,
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'jwreports',
    userInterfaceStyle: 'automatic',
    ios: {
        supportsTablet: true,
        bundleIdentifier: appId
    },
    android: {
        adaptiveIcon: {
            foregroundImage: './assets/images/adaptive-icon.png',
            backgroundColor: colors.androidIconBGColor
        },
        package: appId,
        predictiveBackGestureEnabled: false
    },
    web: {
        output: 'server',
        favicon: './assets/images/favicon.png'
    },
    plugins: [
        oneSignalConfig,
        buildPropertiesConfig,
        navigationBarConfig,
        splashScreenConfig,
        '@react-native-vector-icons/ionicons',
        'expo-font',
        'expo-localization',
        'expo-router',
        'expo-speech-recognition',
        'expo-sqlite',
        'expo-status-bar',
        'expo-web-browser'
    ],
    extra: {
        eas: {
            projectId: '049c5d88-5f8d-4a05-8254-d87dfb408f25'
        }
    },
    experiments: {
        typedRoutes: true,
        reactCompiler: true
    }
}

const config = withSentry(baseConfig, {
    authToken: process.env.EXPO_PUBLIC_SENTRY_AUTH_TOKEN,
    organization: process.env.EXPO_PUBLIC_SENTRY_ORGANIZATION,
    project: process.env.EXPO_PUBLIC_SENTRY_PROJECT,
    url: 'https://sentry.io/'
});

export default config;