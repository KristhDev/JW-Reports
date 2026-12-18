import { ReactNode, useEffect } from 'react';
import { Stack } from 'expo-router';
import * as Sentry from '@sentry/react-native';
import { useUnistyles } from 'react-native-unistyles';

import '@config/i18n';
import '@config/unistyles';

/* Config */
import { emailService, loggerService, notificationsService } from '@config/di';

/* Providers */
import { Provider } from '@providers';

/* Screens */
import { LoadingScreen } from '@ui/screens';

/* Modules */
import { useAuth } from '@auth/hooks';
import { useCourses } from '@courses/hooks';
import { useLessons } from '@lessons/hooks';
import { usePreaching } from '@preaching/hooks';
import { useRevisits } from '@revisits/hooks';
import { useNetwork, usePermissions } from '@shared/hooks';
import { useTheme } from '@theme/hooks';
import { useUI } from '@ui/hooks';

if (__DEV__) require('../ReactotronConfig');

const Navigation = (): ReactNode => {
  const { colors } = useUnistyles().theme;

  const { isAuthLoading, isAuthenticated, refreshAuth } = useAuth();
  const { clearCourses } = useCourses();
  const { clearLessons } = useLessons();
  const { listenCheckPermissions } = usePermissions();
  const { clearPreaching } = usePreaching();
  const { clearRevisits } = useRevisits();
  const { state: { theme } } = useTheme();
  const { wifi } = useNetwork();
  const { isAppReady, listenHideKeyboard, listenShowKeyboard, loadSettings } = useUI();

  /**
   * Effect to clear store when mount component.
   */
  useEffect(() => {
    refreshAuth();

    if (wifi.hasConnection) {
      clearCourses();
      clearLessons();
      clearPreaching();
      clearRevisits();
    }
  }, []);

  /**
   * Effect to listen keyboard.
   */
  useEffect(() => {
    const showListener = listenShowKeyboard();
    const hideListener = listenHideKeyboard();

    return () => {
      showListener.remove();
      hideListener.remove();
    }
  }, []);

  /**
   * Effect to listen check of permissions.
   */
  useEffect(() => {
    const permissionsListener = listenCheckPermissions();

    return () => {
      permissionsListener.remove();
    }
  }, []);

  /**
   * Effect to load settings
   */
  useEffect(() => {
    loadSettings();
  }, []);

  if (!isAppReady || isAuthLoading) return (<LoadingScreen />);

  return (
    <Stack
      screenOptions={{
        animation: 'fade_from_bottom',
        contentStyle: { backgroundColor: colors.background },
        headerShown: false,
        statusBarAnimation: 'fade',
        statusBarBackgroundColor: colors.contentHeader,
        statusBarStyle: (theme === 'dark') ? 'light' : 'dark',
      }}
    >
      <Stack.Screen name="(app)" options={{ headerShown: false }} />
      <Stack.Screen name="auth" />

      <Stack.Screen
        name="modal"
        options={{
          animation: 'fade',
          contentStyle: { backgroundColor: 'transparent' },
          presentation: 'transparentModal',
          statusBarBackgroundColor: (isAuthenticated) ? colors.header : colors.contentHeader
        }}
      />
    </Stack>
  );
}

function RootLayout(): ReactNode {
  /**
   * Effect to mount service for notifications.
   */
  useEffect(() => {
    notificationsService.mount();
  }, []);

  /**
   * Effect to initialize logger
   */
  useEffect(() => {
    loggerService.init();
  }, []);

  /**
   * Effect to initialize email
   */
  useEffect(() => {
    emailService.init();
  }, []);

  return (
    <Provider>
      <Navigation />
    </Provider>
  );
}

export default Sentry.wrap(RootLayout);