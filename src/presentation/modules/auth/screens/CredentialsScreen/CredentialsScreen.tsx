import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { withUnistyles } from 'react-native-unistyles';

/* Components */
import { CredentialsForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniKeyboardAwareScrollView = withUnistyles(KeyboardAwareScrollView);

/**
 * This screen is to display the form to change the credentials
 * of the authenticated user.
 *
 * @return {ReactNode} The rendered form screen of credentials
 */
const CredentialsScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <UniKeyboardAwareScrollView
            contentContainerStyle={{ flexGrow: 1 }}
            uniProps={ (theme) => ({ bottomOffset: theme.margins.xl }) }
        >
            <View style={ themeStyles.screenContainer }>
                <Title
                    containerStyle={ themeStyles.titleContainer }
                    text={ translate('screens.auth.titles.credentials') }
                    textStyle={ themeStyles.screenTitleMd }
                />

                <CredentialsForm />
            </View>
        </UniKeyboardAwareScrollView>
    );
}

export default CredentialsScreen;