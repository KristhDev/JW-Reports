import { ReactNode, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Config */
import { placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { MicrophoneBtn } from '@shared/components';
import { Button, FormField } from '@ui/components';

/* Hooks */
import { useCourses } from '../../hooks';
import { useVoiceRecorder } from '@shared/hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

/* Types */
import type { CourseFormValues } from '@domain/types';

/* Interfaces */
import { UtilFunctions } from '@shared/interfaces';

/* Schemas */
import { generateCourseFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for rendering the fields to create
 * or edit a course.
 *
 * @return {ReactNode} The course form component.
 */
export const CourseForm = (): ReactNode => {
    const coursesPlaceholders = placeholdersService.coursesPlaceholders;

    const router = useRouter();

    const { selectedCourse, saveCourse, updateCourse } = useCourses();
    const { hasRecord, isRecording, record, recordFormField } = useVoiceRecorder();
    const { translate } = useTranslation();
    const { activeFormField, hasActiveFormField } = useUI();

    const buttonText = (selectedCourse.id === '')
        ? translate('forms.actions.save')
        : translate('forms.actions.update');

    /**
     * If the selectedCourse.id is an empty string, then save the formValues, otherwise update the
     * formValues.
     *
     * @param {CourseFormValues} values - CourseFormValues
     * @return {void} This function does not return any value.
     */
    const handleSaveOrUpdate = async (values: CourseFormValues): Promise<void> => {
        const utils: UtilFunctions = { onSuccess: router.back }

        const action = (selectedCourse.id === '')
            ? saveCourse({ values, utils })
            : updateCourse({ values, utils });

        await Promise.resolve(action)
    }

    const { isLoading, executeAsyncAction } = useAsyncAction(handleSaveOrUpdate);

    const { handleChange, handleSubmit, setFieldValue, values } = useAppForm<CourseFormValues>({
        defaultValues: {
            personName: selectedCourse.personName,
            personAbout: selectedCourse.personAbout,
            personAddress: selectedCourse.personAddress,
            publication: selectedCourse.publication
        },
        resolver: zodResolver(generateCourseFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<CourseFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<CourseFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors));
    }

    /**
     * Handles the press event by submitting the form.
     *
     * @return {void} This function does not return anything.
     */
    const handlePress = (): void => {
        handleSubmit(executeAsyncAction, handleInvalid)();
    }

    useEffect(() => {
        if (!hasRecord || !hasActiveFormField) return;
        setFieldValue(activeFormField as keyof CourseFormValues, record);
    }, [ activeFormField, hasActiveFormField, hasRecord, record, setFieldValue ]);

    return (
        <View style={[ themeStyles.formContainer, styles.containerSpacing ]}>

            {/* Person name field */}
            <FormField
                label={ translate('forms.labels.student') }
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
                placeholder={ coursesPlaceholders.PERSON_NAME }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'personName' }
                        onPress={ () => recordFormField('personName') }
                    />
                }
                value={ values.personName }
            />

            {/* Person about field */}
            <FormField
                controlStyle={ styles.multilineControl }
                inputStyle={ styles.aboutInput }
                label={ translate('forms.labels.studentInfo') }
                multiline
                numberOfLines={ 10 }
                onChangeText={ handleChange('personAbout') }
                placeholder={ coursesPlaceholders.PERSON_ABOUT }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'personAbout' }
                        onPress={ () => recordFormField('personAbout') }
                    />
                }
                value={ values.personAbout }
            />

            {/* Person address field */}
            <FormField
                controlStyle={ styles.multilineControl }
                inputStyle={ styles.addressInput }
                label={ translate('forms.labels.address') }
                multiline
                numberOfLines={ 4 }
                onChangeText={ handleChange('personAddress') }
                placeholder={ coursesPlaceholders.PERSON_ADDRESS }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'personAddress' }
                        onPress={ () => recordFormField('personAddress') }
                    />
                }
                value={ values.personAddress }
            />

            {/* Publication field */}
            <FormField
                leftIcon={
                    <UniIonicons
                        name="book-outline"
                        uniProps={ (theme) => ({
                            color: theme.colors.icon,
                            size: theme.fontSizes.icon
                        }) }
                    />
                }
                label={ translate('forms.labels.studyPublication') }
                onChangeText={ handleChange('publication') }
                placeholder={ coursesPlaceholders.PUBLICATION }
                style={ themeStyles.formSpacing }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'publication' }
                        onPress={ () => recordFormField('publication') }
                    />
                }
                value={ values.publication }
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
                text={ buttonText }
            />
        </View>
    );
}