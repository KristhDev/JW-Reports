import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { ReportErrorForm } from '../../components';
import { Title } from '@ui/components';

import { useTranslation } from '@ui/hooks';

import { themeStyles } from '@theme/styles';

const ReportErrorScreen = (): ReactNode => {
    const { translate } = useTranslation();

    return (
        <KeyboardAwareScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={ themeStyles.screenContainer }>
                <Title
                    text={ translate('screens.ui.titles.reportAnError') }
                    textStyle={ themeStyles.screenTitleMd }
                />

                <ReportErrorForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default ReportErrorScreen;