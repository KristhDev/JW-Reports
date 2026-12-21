import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { withUnistyles } from 'react-native-unistyles';

/* Components */
import { RegisterForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniKeyboardAwareScrollView = withUnistyles(KeyboardAwareScrollView);

/**
 * This screen is to show the form that will allow users
 * to create a new account.
 *
 * @return {ReactNode} The rendered form screen of create account
 */
const RegisterScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <UniKeyboardAwareScrollView
            contentContainerStyle={ styles.scrollContent }
            uniProps={ (theme) => ({ bottomOffset: theme.margins.xl }) }
        >
            <View style={ themeStyles.screenContainer }>
                <Title
                    text={ translate('screens.auth.titles.signUp') }
                    textStyle={ themeStyles.screenTitleLg }
                />

                <RegisterForm />
            </View>
        </UniKeyboardAwareScrollView>
    );
}

export default RegisterScreen;