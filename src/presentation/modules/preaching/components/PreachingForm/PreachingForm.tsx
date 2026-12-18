import { ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useRouter } from 'expo-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { timeAdapter, placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { Button, DatetimeField, FormCalendar, FormTime } from '@ui/components';

/* Hooks */
import { usePreaching } from '../../hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

/* Schemas */
import { generatePreachingFormSchema } from './schemas';

/* Types */
import type { PreachingFormValues } from '@domain/types';

/* Interfaces */
import { SaveOrUpdatePreachingOptions } from '../../interfaces';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for rendering the fields to create
 * or edit a preaching.
 *
 * @returns {ReactNode} The preaching form component.
 */
export const PreachingForm = (): ReactNode => {
    const preachingPlaceholders = placeholdersService.preachingPlaceholders;

    const router = useRouter();

    const { selectedPreaching, savePreaching, updatePreaching } = usePreaching();
    const { translate } = useTranslation();
    const { userInterface } = useUI();

    /**
     * If the selected preaching has an id, then update the preaching, otherwise save the preaching.
     *
     * @param {PreachingFormValues} formValues - PreachingFormValues
     * @return {void} This function does not return anything.
     */
    const handleSaveOrUpdate = async (values: PreachingFormValues): Promise<void> => {
        const options: SaveOrUpdatePreachingOptions = { values, utils: { onSuccess: router.back } }

        const action = (selectedPreaching.id === '')
            ? savePreaching(options)
            : updatePreaching(options);

        await Promise.resolve(action)
    }

    const { isLoading: isPreachingLoading, executeAsyncAction } = useAsyncAction(handleSaveOrUpdate);

    const buttonText = (selectedPreaching.id !== '')
        ? translate('forms.actions.update')
        : translate('forms.actions.save');

    const { handleSubmit, setFieldValue, values } = useAppForm<PreachingFormValues>({
        defaultValues: {
            day: new Date(selectedPreaching.day),
            initHour: new Date(selectedPreaching.initHour),
            finalHour: new Date(selectedPreaching.finalHour)
        },
        resolver: zodResolver(generatePreachingFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<PreachingFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<PreachingFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Handles the press event of the save button by submitting the form.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(executeAsyncAction, handleInvalid)();
    }

    return (
        <View style={[ themeStyles.formContainer, styles.container ]}>

            {/* Day field */}
            { userInterface.oldDatetimePicker ? (
                <DatetimeField
                    disabled={ isPreachingLoading }
                    icon={
                        <UniIonicons
                            name="calendar-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="DD"
                    label={ translate('forms.labels.preaching.preachingDay') }
                    mode="date"
                    onChangeDate={ (date) => setFieldValue('day', timeAdapter.toDate(date)) }
                    placeholder={ preachingPlaceholders.DAY }
                    value={ values.day.toString() }
                />
            ) : (
                <FormCalendar
                    editable={ !isPreachingLoading }
                    icon={
                        <UniIonicons
                            name="calendar-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="DD"
                    label={ translate('forms.labels.preaching.preachingDay') }
                    onChangeDate={ (date) => setFieldValue('day', timeAdapter.toDate(date)) }
                    value={ values.day.toString() }
                />
            ) }

            {/* Init hour field */}
            { (userInterface.oldDatetimePicker) ? (
                <DatetimeField
                    disabled={ isPreachingLoading }
                    icon={
                        <UniIonicons
                            name="time-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="HH:mm"
                    label={ translate('forms.labels.preaching.initHour') }
                    mode="time"
                    onChangeDate={ (date) => setFieldValue('initHour', timeAdapter.toDate(date)) }
                    placeholder={ preachingPlaceholders.HOUR }
                    value={ values.initHour.toString() }
                />
            ) : (
                <FormTime
                    editable={ !isPreachingLoading }
                    icon={
                        <UniIonicons
                            name="time-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="HH:mm"
                    label={ translate('forms.labels.preaching.initHour') }
                    onChangeTime={ (date) => setFieldValue('initHour', timeAdapter.toDate(date)) }
                    value={ values.initHour.toString() }
                />
            ) }

            {/* Final hour field */}
            { userInterface.oldDatetimePicker ? (
                <DatetimeField
                    disabled={ isPreachingLoading }
                    icon={
                        <UniIonicons
                            name="time-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="HH:mm"
                    label={ translate('forms.labels.preaching.finalHour') }
                    mode="time"
                    onChangeDate={ (date) => setFieldValue('finalHour', timeAdapter.toDate(date)) }
                    placeholder={ preachingPlaceholders.HOUR }
                    style={ themeStyles.formSpacing }
                    value={ values.finalHour.toString() }
                />
            ) : (
                <FormTime
                    editable={ !isPreachingLoading }
                    icon={
                        <UniIonicons
                            name="time-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="HH:mm"
                    label={ translate('forms.labels.preaching.finalHour') }
                    onChangeTime={ (date) => setFieldValue('finalHour', timeAdapter.toDate(date)) }
                    style={ themeStyles.formSpacing }
                    value={ values.finalHour.toString() }
                />
            ) }

            {/* Submit button */}
            <Button
                disabled={ isPreachingLoading }
                icon={ (isPreachingLoading) && (
                    <UniActivityIndicator
                        uniProps={ (theme) => ({
                            color: theme.colors.contentHeader,
                            size: theme.fontSizes.icon
                        }) }
                    />
                ) }
                onPress={ handlePress }
                text={ buttonText  }
            />
        </View>
    );
}
