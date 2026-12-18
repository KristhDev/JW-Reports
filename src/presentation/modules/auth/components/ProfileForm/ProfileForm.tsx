import { ReactNode, useState } from 'react'
import { View, ActivityIndicator } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import { UnistylesRuntime, withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { publisherService, placeholdersService, toasterAdapter } from '@config/di';

/* Constants */
import { HOURS_REQUIREMENTS, pioners } from '@application/constants/utils';

/* Components */
import { Button, Checkbox, FormField, FormSelect } from '@ui/components';

/* Hooks */
import { useAuth } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation } from '@ui/hooks';

/* Interfaces */
import { ProfileData } from '../../interfaces';

/* Schemas */
import { generateProfileFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for rendering the fields so that an
 * authenticated user can update their profile data.
 *
 * @return {ReactNode} The rendered form component.
 */
export const ProfileForm = (): ReactNode => {
    const authPlaceholders = placeholdersService.authPlaceholders;
    const PIONERS_OPTIONS = publisherService.PIONERS_OPTIONS;

    const { user, updateProfile } = useAuth();
    const { translate } = useTranslation();
    const { isLoading, executeAsyncAction } = useAsyncAction(updateProfile);

    const [ editHoursRequirement, setEditHoursRequirement ] = useState<boolean>(
        !Object.values(HOURS_REQUIREMENTS).includes(user?.hoursRequirement as any || HOURS_REQUIREMENTS.ninguno)
    );

    const { handleChange, handleSubmit, setFieldValue, values } = useAppForm<Omit<ProfileData, 'pioner'> & { pioner: string }>({
        defaultValues: {
            name: user.name,
            surname: user.surname,
            pioner: user.pioner,
            hoursRequirement: user?.hoursRequirement || 0,
            hoursLDC: user?.hoursLDC || false
        },
        resolver: zodResolver(generateProfileFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<Omit<ProfileData, 'pioner'> & { pioner: string }>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<Omit<ProfileData, 'pioner'> & { pioner: string }>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors), { bottomOffset: UnistylesRuntime.getTheme().margins.xs });
    }

    /**
     * Handles the form submission casting the pioner to its union type
     * since it was already validated against the pioners options.
     *
     * @param {Omit<ProfileData, 'pioner'> & { pioner: string }} values - The values of the form.
     * @return {Promise<void>} A promise that resolves when the action is completed.
     */
    const onSubmit = async (values: Omit<ProfileData, 'pioner'> & { pioner: string }): Promise<void> => {
        await executeAsyncAction(values as ProfileData);
    }

    /**
     * Handles selecting a value from the hours requirement dropdown, setting the hoursRequirement
     * form value to the value of the selected option, and setting the editHoursRequirement state
     * to false.
     *
     * @param {string} value - the value of the selected option
     * @return {void} This function does not return anything.
     */
    const handleSelect = (value: string): void => {
        setFieldValue('hoursRequirement', HOURS_REQUIREMENTS[value as keyof typeof HOURS_REQUIREMENTS] || 0);
        setFieldValue('pioner', value);
        setEditHoursRequirement(false);
    }

    /**
     * Handles the press event of the save button by submitting the form
     * if it is valid or showing the errors if it is not.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(onSubmit, handleInvalid)();
    }

    return (
        <View style={[ themeStyles.formContainer, { justifyContent: 'flex-start' } ]}>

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

            {/* Pioner field */}
            <FormSelect
                icon={
                    <UniIonicons
                        name="briefcase-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.icon,
                            size: theme.fontSizes.icon
                        }) }
                    />
                }
                items={ PIONERS_OPTIONS }
                label={ translate('forms.labels.pioner') }
                onChange={ handleSelect }
                placeholder={ translate('forms.placeholders.selectOne') }
                style={{ marginBottom: 0 }}
                title={ translate('modals.auth.titles.selectPioneer') }
                value={ values.pioner }
            />

            { (values.pioner !== pioners.NINGUNO) && (
                <>
                    {/* Hours requirement field */}
                    <FormField
                        autoCapitalize="none"
                        editable={ editHoursRequirement && !isLoading }
                        leftIcon={
                            <UniIonicons
                                name="time-outline"
                                uniProps={ (theme) => ({
                                    color: theme.colors.icon,
                                    size: theme.fontSizes.icon
                                }) }
                            />
                        }
                        label={ translate('forms.labels.hoursRequirement') }
                        placeholder={ authPlaceholders.HOURS_REQUIREMENT }
                        style={ styles.hoursField }
                        onChangeText={ handleChange('hoursRequirement') }
                        value={ values.hoursRequirement.toString() }
                    />

                    {/* Checkbox to edit hours requirement */}
                    <Checkbox
                        onPress={ () => setEditHoursRequirement(!editHoursRequirement) }
                        status={ editHoursRequirement ? 'checked' : 'unchecked' }
                        label={ translate('forms.checkboxes.auth.editHoursRequirement') }
                        style={ styles.checkboxSpacing }
                    />
                </>
            ) }

            <Checkbox
                onPress={ () => setFieldValue('hoursLDC', !values.hoursLDC) }
                status={ values.hoursLDC ? 'checked' : 'unchecked' }
                label={ translate('forms.checkboxes.auth.ldcParticipation') }
                style={ styles.checkboxSpacing }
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
                pressableStyle={ styles.submitButton }
                text={ translate('forms.actions.save') }
            />
        </View>
    );
}
