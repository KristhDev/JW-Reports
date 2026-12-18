import { ReactNode } from 'react';
import { Text, View, ActivityIndicator } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { Button, FormField, Link } from '@ui/components';

/* Hooks */
import { useAuth } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { EmailData } from '../../interfaces';

/* Schemas */
import { generateForgotPasswordFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for rendering the fields to request a user's
 * password reset to recover their account.
 *
 * @return {ReactNode} The rendered form component.
 */
export const ForgotPasswordForm = (): ReactNode => {
    const authPlaceholders = placeholdersService.authPlaceholders;

    const router = useRouter();

    const { resetPassword } = useAuth();
    const { translate } = useTranslation();
    const { isLoading, executeAsyncAction } = useAsyncAction(resetPassword);

    const { handleChange, handleSubmit, reset, values } = useAppForm<EmailData>({
        defaultValues: { email: '' },
        resolver: zodResolver(generateForgotPasswordFormSchema())
    });

    /**
     * Handles the form submission by resetting the password and
     * cleaning the form on success.
     *
     * @param {EmailData} values - The values of the form.
     * @return {Promise<void>} A promise that resolves when the action is completed.
     */
    const onSubmit = async (values: EmailData): Promise<void> => {
        await executeAsyncAction(values);
        reset();
    }

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<EmailData>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<EmailData>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Handles the press event of the reset password button by submitting the form
     * if it is valid or showing the errors if it is not.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(onSubmit, handleInvalid)();
    }

    return (
        <View style={ themeStyles.formContainer }>
            <View style={[ themeStyles.btnLink, styles.infoContainer ]}>
                <Text style={[ themeStyles.formText, styles.paragraphText ]}>
                    { translate('forms.paragraphs.forgotPassword') }
                </Text>
            </View>

            {/* Email field */}
            <FormField
                autoCapitalize="none"
                editable={ !isLoading }
                leftIcon={
                    <UniIonicons
                        name="mail-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.icon,
                            size: theme.fontSizes.icon
                        }) }
                    />
                }
                keyboardType="email-address"
                label={ translate('forms.labels.email') }
                onChangeText={ handleChange('email') }
                placeholder={ authPlaceholders.EMAIL }
                style={ themeStyles.formSpacing }
                value={  values.email }
            />

            {/* Submit button */}
            <Button
                disabled={ isLoading }
                icon={ (isLoading) && (
                    <UniActivityIndicator
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.icon
                        }) }
                    />
                ) }
                onPress={ handlePress }
                text={ translate('forms.actions.auth.resetPassword') }
            />

            {/* Sign in link */}
            <View style={[ themeStyles.btnLink, styles.signInLinkContainer ]}>
                <Link
                    onPress={ () => router.back() }
                    testID="forgot-pass-form-sign-in"
                >
                    { translate('forms.links.signInWithAccount') }
                </Link>
            </View>

            <View style={{ flex: 1 }} />
        </View>
    );
}