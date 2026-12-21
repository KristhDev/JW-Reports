import { ReactNode, FC, useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter, placeholdersService, messagesService, toasterAdapter } from '@config/di';

/* Models */
import { ImageModel } from '@domain/models';

/* Components */
import { MicrophoneBtn } from '@shared/components';
import { Button, DatetimeField, FormCalendar, FormField, FormImage } from '@ui/components';

/* Hooks */
import { useReturnVisits } from '../../hooks';
import { useVoiceRecorder } from '@shared/hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

/* Schemas */
import { generateReturnVisitFormSchema } from './schemas';

/* Types */
import type { ReturnVisitFormValues } from '@domain/types';

/* Interfaces */
import { UtilFunctions } from '@shared/interfaces';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

const defaultReturnVisit = require('@assets/return-visit-default.jpg');

/**
 * This component is responsible for rendering the fields to create
 * or edit a return visit.
 *
 * @return {ReactNode} Rendered component form to create or edit a return visit
 */
export const ReturnVisitForm: FC = (): ReactNode => {
    const returnVisitsMessages = messagesService.returnVisitsMessages;
    const returnVisitsPlaceholders = placeholdersService.returnVisitsPlaceholders;

    const [ image, setImage ] = useState<ImageModel | null>(null);

    const router = useRouter();

    const { selectedReturnVisit, saveReturnVisit, updateReturnVisit } = useReturnVisits();
    const { translate } = useTranslation();
    const { isRecording, record, hasRecord, recordFormField } = useVoiceRecorder();
    const { activeFormField, userInterface, hasActiveFormField } = useUI();

    const btnText = selectedReturnVisit.id === '' ? translate('forms.actions.save') : translate('forms.actions.update');

    /**
     * Handles the save or update of a return visit based on the selected return visit ID.
     *
     * @param {ReturnVisitFormValues} returnVisitValues - The values of the return visit to save or update.
     * @return {void} This function does not return anything.
     */
    const handleSaveOrUpdate = async (returnVisitValues: ReturnVisitFormValues): Promise<void> => {
        const values = { ...returnVisitValues, image }
        const successMessage = returnVisitsMessages.ADDED_SUCCESS;
        const utils: UtilFunctions = { onSuccess: router.back }

        const action = (selectedReturnVisit.id === '')
            ? saveReturnVisit({ values, successMessage, utils })
            : updateReturnVisit({ values, utils });

        await Promise.resolve(action)
    }

    const { isLoading, executeAsyncAction } = useAsyncAction(handleSaveOrUpdate);

    const { handleChange, handleSubmit, setFieldValue, values } = useAppForm<ReturnVisitFormValues>({
        defaultValues: {
            personName: selectedReturnVisit.personName,
            about: selectedReturnVisit.about,
            address: selectedReturnVisit.address,
            nextVisit: new Date(selectedReturnVisit.nextVisit)
        },
        resolver: zodResolver(generateReturnVisitFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<ReturnVisitFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<ReturnVisitFormValues>): void => {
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

    useEffect(() => {
        if (!hasRecord || !hasActiveFormField) return;
        setFieldValue(activeFormField as keyof ReturnVisitFormValues, record);
    }, [ activeFormField, hasActiveFormField, hasRecord, record, setFieldValue ]);

    return (
        <View style={[ themeStyles.formContainer, styles.containerSpacing ]}>

            {/* Person name field */}
            <FormField
                editable={ !isLoading }
                label={ translate('forms.labels.personName') }
                leftIcon={
                    <UniIonicons
                        name="person-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.icon,
                            size: theme.fontSizes.icon
                        }) }
                    />
                }
                onChangeText={ handleChange('personName') }
                placeholder={ returnVisitsPlaceholders.PERSON_NAME }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'personName' }
                        onPress={ () => recordFormField('personName') }
                    />
                }
                value={ values.personName }
            />

            {/* About field */}
            <FormField
                controlStyle={ styles.multilineControl }
                editable={ !isLoading }
                inputStyle={ styles.aboutInput }
                label={ translate('forms.labels.personAbout') }
                multiline
                numberOfLines={ 7 }
                onChangeText={ handleChange('about') }
                placeholder={ returnVisitsPlaceholders.ABOUT }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'about' }
                        onPress={ () => recordFormField('about') }
                    />
                }
                value={ values.about }
            />

            {/* Address field */}
            <FormField
                controlStyle={ styles.multilineControl }
                editable={ !isLoading }
                inputStyle={ styles.addressInput }
                label={ translate('forms.labels.address') }
                multiline
                numberOfLines={ 3 }
                onChangeText={ handleChange('address') }
                placeholder={ returnVisitsPlaceholders.ADDRESS }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'address' }
                        onPress={ () => recordFormField('address') }
                    />
                }
                value={ values.address }
            />

            {/* Photo field */}
            <FormImage
                defaultImage={ defaultReturnVisit }
                disabled={ isLoading }
                imageUrl={ selectedReturnVisit.photo }
                label={ translate('forms.labels.photo') }
                onSelectImage={ setImage }
                showCameraButton
                showGalleryButton
            />

            {/* Next visit field */}
            { (userInterface.oldDatetimePicker) ? (
                <DatetimeField
                    disabled={ isLoading }
                    icon={
                        <UniIonicons
                            name="calendar-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="DD/MM/YYYY"
                    label={ translate('forms.labels.nextVisit') }
                    mode="date"
                    onChangeDate={ (date: string) => setFieldValue('nextVisit', timeAdapter.toDate(date)) }
                    placeholder={ returnVisitsPlaceholders.NEXT_VISIT }
                    style={ themeStyles.formSpacing }
                    value={ values.nextVisit.toString() }
                />
            ) : (
                <FormCalendar
                    editable={ !isLoading }
                    icon={
                        <UniIonicons
                            name="calendar-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    }
                    inputDateFormat="DD/MM/YYYY"
                    label={ translate('forms.labels.nextVisit') }
                    onChangeDate={ (date: string) => setFieldValue('nextVisit', timeAdapter.toDate(date)) }
                    style={ themeStyles.formSpacing }
                    value={ values.nextVisit.toString() }
                />
            ) }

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
                text={ btnText }
            />
        </View>
    );
}