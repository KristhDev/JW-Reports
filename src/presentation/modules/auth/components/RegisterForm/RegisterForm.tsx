import { ReactNode, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { Button, EyeBtn, FormField, Link } from '@ui/components';

/* Hooks */
import { useAuth } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { SignUpData } from '../../interfaces';

/* Schemas */
import { generateRegisterFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

type RegisterFormValues = SignUpData & { confirmPassword: string };

/**
 * This component is responsible for rendering the fields so that a user
 * can register in the app.
 *
 * @return {ReactNode} The rendered form component.
 */
export const RegisterForm = (): ReactNode => {
    const authPlaceholders = placeholdersService.authPlaceholders;

    const [ showPassword, setShowPassword ] = useState<boolean>(false);
    const [ showConfirmPassword, setShowConfirmPassword ] = useState<boolean>(false);

    const router = useRouter();

    const { signUp } = useAuth();
    const { translate } = useTranslation();
    const { isLoading, executeAsyncAction } = useAsyncAction(signUp);

    const { handleChange, handleSubmit, reset, values } = useAppForm<RegisterFormValues>({
        defaultValues: {
            name: '',
            surname: '',
            email: '',
            password: '',
            confirmPassword: ''
        },
        resolver: zodResolver(generateRegisterFormSchema())
    });

    /**
     * Handles the form submission by cleaning the form on success.
     *
     * @param {SignUpData} values - The values of the form.
     * @return {Promise<void>} A promise that resolves when the action is completed.
     */
    const onSubmit = async (values: RegisterFormValues): Promise<void> => {
        await executeAsyncAction(values);
        reset();
    }

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<SignUpData>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<RegisterFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Handles the press event of the register button by submitting the form
     * if it is valid or showing the errors if it is not.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(onSubmit, handleInvalid)();
    }

    return (
        <View style={ themeStyles.formContainer }>

            {/* Name field */}
            <FormField
                autoCapitalize="none"
                editable={ !isLoading }
                leftIcon={
                    <UniIonicons
                        name="person-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.icon,
                            size: theme.fontSizes.icon
                        }) }
                    />
                }
                label={ translate('forms.labels.name') }
                onChangeText={ handleChange('name') }
                placeholder={ authPlaceholders.NAME }
                value={ values.name }
            />

            {/* Surname field */}
            <FormField
                autoCapitalize="none"
                editable={ !isLoading }
                leftIcon={
                    <UniIonicons
                        name="people-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.icon,
                            size: theme.fontSizes.icon
                        }) }
                    />
                }
                label={ translate('forms.labels.surname') }
                onChangeText={ handleChange('surname') }
                placeholder={ authPlaceholders.SURNAME }
                value={ values.surname }
            />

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
                value={ values.email }
            />

            {/* Password field */}
            <FormField
                autoCapitalize="none"
                editable={ !isLoading }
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
                onChangeText={ handleChange('password') }
                placeholder={ authPlaceholders.PASSWORD }
                secureTextEntry={ !showPassword }
                value={ values.password }
            />

            {/* Confirm password field */}
            <FormField
                autoCapitalize="none"
                editable={ !isLoading }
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
                onChangeText={ handleChange('confirmPassword') }
                placeholder={ authPlaceholders.CONFIRM_PASSWORD }
                secureTextEntry={ !showConfirmPassword }
                value={ values.confirmPassword }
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
                pressableStyle={ themeStyles.formButtonTopSpacing }
                text={ translate('forms.actions.auth.signUp') }
            />

            {/* Sign in link */}
            <View style={ themeStyles.btnLink }>
                <Text style={ themeStyles.formText }>
                    { translate('forms.links.signIn.ask') }
                </Text>

                <Link
                    onPress={ () => router.back() }
                    testID="register-form-sign-in"
                >
                    { translate('forms.links.signIn.action') }
                </Link>
            </View>
        </View>
    );
}