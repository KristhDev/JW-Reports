import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Components */
import { FeedbackForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useTranslation } from '@ui/hooks';

/* Styles */
import { themeStyles } from '@theme/styles';

const FeedbackScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={ themeStyles.screenContainer }>
                <Title
                    text={ translate('screens.ui.titles.feedback') }
                    textStyle={ themeStyles.screenTitleMd }
                />

                <FeedbackForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default FeedbackScreen;