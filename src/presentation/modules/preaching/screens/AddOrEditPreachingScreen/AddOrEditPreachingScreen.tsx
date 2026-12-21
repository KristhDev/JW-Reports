import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

/* Components */
import { PreachingForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { usePreaching } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';

/**
 * This screen is responsible for grouping the components to add or
 * edit a preaching day.
 *
 * @return {ReactNode} rendered component to show form to add or edit a preaching day
 */
const AddOrEditPreachingScreen = (): ReactNode => {
    const { selectedPreaching } = usePreaching();
    const { translate } = useTranslation();

    const title = translate('screens.preaching.titles.preachingDay', {
        action: (selectedPreaching.id === '') 
            ? translate('forms.actions.add') 
            : translate('forms.actions.edit')
    }).toUpperCase();

    return (
        <KeyboardAwareScrollView
            contentContainerStyle={{ flexGrow: 1 }}
        >
            <View style={ themeStyles.screenContainer }>
                <Title
                    containerStyle={ themeStyles.titleContainer }
                    textStyle={ themeStyles.screenTitleMd }
                    text={ title }
                />

                <PreachingForm />
            </View>
        </KeyboardAwareScrollView>
    );
}

export default AddOrEditPreachingScreen;