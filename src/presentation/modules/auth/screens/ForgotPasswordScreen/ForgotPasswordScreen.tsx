import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Components */
import { ForgotPasswordForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Styles */
import { themeStyles } from '@theme/styles';

/**
 * This screen is to display the form to request a
 * password reset.
 *
 * @return {ReactNode} The rendered form screen of credentials
 */
const ForgotPasswordScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={ themeStyles.screenContainer }>
                <Title
                    text={ translate('screens.auth.titles.forgotPassword') }
                    textStyle={ themeStyles.screenTitleLg }
                />

                <ForgotPasswordForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default ForgotPasswordScreen;