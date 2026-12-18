import { ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import { UnistylesRuntime, withUnistyles } from 'react-native-unistyles';

/* Components */
import { Button, FormField } from '@ui/components';

/* Hooks */
import { useEmail } from '../../hooks';
import { useAppForm, useTranslation } from '@ui/hooks';

/* Schemas */
import { generateFeedbackFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Styles */
import { themeStyles } from '@theme/styles';
import { toasterAdapter } from '@config/di';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

interface FeedbackFormValues {
    message: string;
}

/**
 * This component is responsible for rendering the fields to send a feedback
 * and also handles the logic to send the email.
 *
 * @returns {ReactNode} The rendered form component.
 */
export const FeedbackForm = (): ReactNode => {
    const { sendFeedbackEmail } = useEmail();
    const { translate } = useTranslation();

    const { handleChange, handleSubmit, reset, values, formState: { isSubmitting } } = useAppForm<FeedbackFormValues>({
        defaultValues: { message: '' },
        resolver: zodResolver(generateFeedbackFormSchema())
    });

    /**
     * Handles the send feedback email functionality.
     *
     * @param {FeedbackFormValues} values - The values of the form.
     * @return {Promise<void>} A promise that resolves when the email is sent.
     */
    const onSubmit = async ({ message }: FeedbackFormValues): Promise<void> => {
        await sendFeedbackEmail(message, { onFinish: reset });
    }

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<FeedbackFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<FeedbackFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors), { bottomOffset: UnistylesRuntime.getTheme().margins.xs });
    }

    /**
     * Handles the press event of the send button by submitting the form.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(onSubmit, handleInvalid)();
    }

    return (
        <View style={[ themeStyles.formContainer, { flex: 0 } ]}>
            <FormField
                controlStyle={ styles.formControlPadding }
                editable={ !isSubmitting }
                inputStyle={ styles.messageInput }
                label={ translate('forms.labels.shared.typeMessage') }
                multiline
                numberOfLines={ 10 }
                onChangeText={ handleChange('message') }
                style={ styles.formSpacing }
                value={ values.message }
            />

            <Button
                disabled={ isSubmitting }
                icon={ (isSubmitting) && (
                    <UniActivityIndicator
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.icon
                        }) }
                    />
                ) }
                onPress={ handlePress }
                text={ translate('forms.actions.send') }
            />
        </View>
    );
}