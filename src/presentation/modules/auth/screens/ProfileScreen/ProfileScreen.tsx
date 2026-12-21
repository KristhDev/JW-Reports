import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Components */
import { ProfileForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

/**
 * This screen is to display the form that changes the
 * authenticated user's profile information.
 *
 * @return {ReactNode} The rendered form screen of profile
 */
const ProfileScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={ themeStyles.screenContainer }>
                <Title
                    containerStyle={ themeStyles.titleContainer }
                    text={ translate('screens.auth.titles.profile') }
                    textStyle={ themeStyles.screenTitleMd }
                />

                <ProfileForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default ProfileScreen;