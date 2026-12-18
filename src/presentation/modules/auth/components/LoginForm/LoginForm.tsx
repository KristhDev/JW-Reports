import { ReactNode, useState } from 'react';
import { ActivityIndicator, Text, View, useWindowDimensions } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import { useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { Button, EyeBtn, FormField, Link } from '@ui/components';

/* Hooks */
import { useAuth } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { SignInData } from '../../interfaces';

/* Schemas */
import { generateLoginFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * Renders a login form component.
 *
 * @return {ReactNode} The login form component.
 */
export const LoginForm = (): ReactNode => {
    const authPlaceholders = placeholdersService.authPlaceholders;

    const [ showPassword, setShowPassword ] = useState<boolean>(false);
    const { width } = useWindowDimensions();

    const router = useRouter();

    const { signIn } = useAuth();
    const { translate } = useTranslation();
    const { isLoading, executeAsyncAction } = useAsyncAction(signIn);

    const { handleChange, handleSubmit, values } = useAppForm<SignInData>({
        defaultValues: {
            email: '',
            password: ''
        },
        resolver: zodResolver(generateLoginFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<SignInData>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<SignInData>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Handles the press event of the login button by submitting the form
     * if it is valid or showing the errors if it is not.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(executeAsyncAction, handleInvalid)();
    }

    return (
        <View style={[ themeStyles.formContainer, themeStyles.formSpacing, { flex: 0 } ]}>

            <View style={{ height: width / 4 }} />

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
                style={ themeStyles.formSpacing }
                value={ values.password }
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
                text={ translate('forms.actions.auth.signIn') }
            />

            {/* Sign up link */}
            <View style={ themeStyles.btnLink }>
                <Text style={ themeStyles.formText }>
                    { translate('forms.links.createAccount.ask') }
                </Text>

                <Link
                    onPress={ () => router.navigate('/auth/register') }
                    testID="login-form-sign-up"
                >
                    { translate('forms.links.createAccount.action') }
                </Link>
            </View>

            {/* Forgot password link */}
            <View style={[ themeStyles.btnLink, themeStyles.spacingTopSm ]}>
                <Link
                    onPress={ () => router.navigate('/auth/forgot-password') }
                    testID="login-form-forgor-pass"
                >
                    { translate('forms.links.forgotPassword') }
                </Link>
            </View>
        </View>
    );
}