import { ReactNode, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { UnistylesRuntime, withUnistyles } from 'react-native-unistyles';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { Button, EyeBtn, FormField } from '@ui/components';

/* Hooks */
import { useAuth } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { EmailData, UpdatePasswordData } from '../../interfaces';

/* Schemas */
import { generateEmailFormSchema, generatePasswordFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

type UpdatePasswordFormValues = UpdatePasswordData & { confirmPassword: string };

/**
 * The function takes no arguments and returns a component that renders a form
 * for updating user credentials.
 *
 * @return {ReactNode} The rendered form component.
 */
export const CredentialsForm = (): ReactNode => {
    const authPlaceholders = placeholdersService.authPlaceholders;

    const [ showPassword, setShowPassword ] = useState<boolean>(false);
    const [ showConfirmPassword, setShowConfirmPassword ] = useState<boolean>(false);

    const { user, updateEmail, updatePassword } = useAuth();
    const { isLoading: isLoadingUpdateEmail, executeAsyncAction: excuteAsyncUpdateEmail } = useAsyncAction(updateEmail);
    const { isLoading: isLoadingUpdatePassword, executeAsyncAction: excuteAsyncUpdatePassword } = useAsyncAction(updatePassword);
    const { translate } = useTranslation();

    const updateEmailForm = useAppForm<EmailData>({
        defaultValues: { email: user.email },
        resolver: zodResolver(generateEmailFormSchema(user.email))
    });

    const updatePasswordForm = useAppForm<UpdatePasswordFormValues>({
        defaultValues: {
            password: '',
            confirmPassword: ''
        },
        resolver: zodResolver(generatePasswordFormSchema())
    });

    const emailValues = updateEmailForm.watch();
    const passwordValues = updatePasswordForm.watch();

    /**
     * Handles the form submission by cleaning the password form on success.
     *
     * @param {UpdatePasswordFormValues} values - The values of the form.
     * @return {Promise<void>} A promise that resolves when the action is completed.
     */
    const onSubmitPassword = async (values: UpdatePasswordFormValues): Promise<void> => {
        await excuteAsyncUpdatePassword(values);
        updatePasswordForm.reset();
    }

    /**
     * Handles the invalid submission of the email form by showing the first form error.
     *
     * @param {FieldErrors<EmailData>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalidEmail = (errors: FieldErrors<EmailData>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors), { bottomOffset: UnistylesRuntime.getTheme().margins.xs });
    }

    /**
     * Handles the invalid submission of the password form by showing the first form error.
     *
     * @param {FieldErrors<UpdatePasswordFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalidPassword = (errors: FieldErrors<UpdatePasswordFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors), { bottomOffset: UnistylesRuntime.getTheme().margins.xs });
    }

    /**
     * Handles submitting the form for updating the user's email.
     *
     * If the form is valid, calls the handleSubmit function of the form.
     * Otherwise, shows the errors of the form.
     *
     * @return {void} This function does not return anything.
     */
    const handleSubmitUpdateEmail = (): void => {
        updateEmailForm.handleSubmit(excuteAsyncUpdateEmail, handleInvalidEmail)();
    }

    /**
     * Handles submitting the form for updating the user's password.
     *
     * If the form is valid, calls the handleSubmit function of the form.
     * Otherwise, shows the errors of the form.
     *
     * @return {void} This function does not return anything.
     */
    const handleSubmitUpdatePassword = (): void => {
        updatePasswordForm.handleSubmit(onSubmitPassword, handleInvalidPassword)();
    }

    return (
        <View>
            <View style={ styles.sectionContainer }>

                {/* Email field */}
                <FormField
                    autoCapitalize="none"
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
                    onChangeText={ updateEmailForm.handleChange('email') }
                    placeholder={ authPlaceholders.EMAIL }
                    style={ themeStyles.formSpacing }
                    value={ emailValues.email }
                />

                {/* Submit button */}
                <Button
                    disabled={ isLoadingUpdateEmail }
                    icon={ (isLoadingUpdateEmail) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    ) }
                    onPress={ handleSubmitUpdateEmail }
                    pressableStyle={ themeStyles.formSpacing }
                    text={ translate('forms.actions.auth.changeEmail') }
                />
            </View>

            <View style={ styles.sectionContainer }>

                {/* New password field */}
                <FormField
                    autoCapitalize="none"
                    editable={ !isLoadingUpdatePassword }
                    leftIcon={
                        <UniIonicons
                            name="key-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.icon,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    rightIcon={
                        <EyeBtn
                            onToggle={ setShowPassword }
                            value={ showPassword }
                        />
                    }
                    label={ translate('forms.labels.password') }
                    onChangeText={ updatePasswordForm.handleChange('password') }
                    placeholder={ authPlaceholders.PASSWORD }
                    secureTextEntry={ !showPassword }
                    value={ passwordValues.password }
                />

                {/* Confirm password field */}
                <FormField
                    autoCapitalize="none"
                    editable={ !isLoadingUpdatePassword }
                    leftIcon={
                        <UniIonicons
                            name="key-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.icon,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    rightIcon={
                        <EyeBtn
                            onToggle={ setShowConfirmPassword }
                            value={ showConfirmPassword }
                        />
                    }
                    label={ translate('forms.labels.confirmPassword') }
                    onChangeText={ updatePasswordForm.handleChange('confirmPassword') }
                    placeholder={ authPlaceholders.CONFIRM_NEW_PASSWORD }
                    secureTextEntry={ !showConfirmPassword }
                    style={ themeStyles.formSpacing }
                    value={ passwordValues.confirmPassword }
                />

                {/* Submit button */}
                <Button
                    disabled={ isLoadingUpdatePassword }
                    icon={ (isLoadingUpdatePassword) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    ) }
                    onPress={ handleSubmitUpdatePassword }
                    pressableStyle={ themeStyles.formSpacing }
                    text={ translate('forms.actions.auth.changePassword') }
                />
            </View>
        </View>
    );
}