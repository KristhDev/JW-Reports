import { ReactNode } from 'react';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { withUnistyles } from 'react-native-unistyles';

/* Components */
import { RevisitForm } from '../../components';
import { Title } from '@ui/components';

/* Hooks */
import { useRevisits } from '../../hooks';
import { useTranslation } from '@ui/hooks';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniKeyboardAwareScrollView = withUnistyles(KeyboardAwareScrollView);

/**
 * This screen is responsible for grouping the components to add or
 * edit a revisit.
 *
 * @return {ReactNode} rendered component to show form to add or edit a revisit
 */
const AddOrEditRevisit = (): ReactNode => {
    const { selectedRevisit } = useRevisits();
    const { translate } = useTranslation();

    const title = translate('screens.revisits.titles.revisit', {
        action: (selectedRevisit.id === '') 
            ? translate('forms.actions.add') 
            : translate('forms.actions.edit')
    }).toUpperCase();

    return (
        <>
            <UniKeyboardAwareScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                uniProps={ (theme) => ({ bottomOffset: theme.margins.xl }) }
            >
                <View style={[ themeStyles.screenContainer, styles.screenContainer ]}>
                    <Title
                        containerStyle={ themeStyles.titleContainer }
                        text={ title }
                        textStyle={ themeStyles.screenTitleMd }
                    />

                    <RevisitForm />
                </View>
            </UniKeyboardAwareScrollView>

            {/* <MicrophoneBtn
                conditionForNotRecording={ conditionForNotRecording }
                onNotRecording={ handleNotRecording }
                onRecord={ setRecordedAudio }
            /> */}
        </>
    );
}

export default AddOrEditRevisit;