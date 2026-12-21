import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Components */
import { LoginForm } from '../../components';
import { ThemeBtn, Title } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Styles */
import { themeStyles } from '@theme/styles';

/**
 * This screen is to display the form to login with
 * an account.
 *
 * @return {ReactNode} The rendered form screen of credentials
 */
const LoginScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={ themeStyles.screenContainer }>
                <Title
                    text={ translate('screens.auth.titles.signIn') }
                    textStyle={ themeStyles.screenTitleLg }
                />

                <ThemeBtn />

                <LoginForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default LoginScreen;