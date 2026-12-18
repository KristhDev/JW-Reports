import { ReactNode, useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native';
import { useRouter } from 'expo-router';
import { withUnistyles } from 'react-native-unistyles';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import Ionicons from '@react-native-vector-icons/ionicons';

/* DI */
import { timeAdapter, placeholdersService, toasterAdapter } from '@config/di';

/* Components */
import { MicrophoneBtn } from '@shared/components';
import { Button, DatetimeField, FormCalendar, FormField } from '@ui/components';

/* Hooks */
import { useLessons } from '@lessons/hooks';
import { useVoiceRecorder } from '@shared/hooks';
import { useAppForm, useAsyncAction, useTranslation, useUI } from '@ui/hooks';

/* Schemas */
import { generateLessonFormSchema } from './schemas';

/* Interfaces */
import { LessonFormValues } from '../../interfaces';

/* Utils */
import { flattenFormErrors } from '@utils';

/* Theme */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);
const UniIonicons = withUnistyles(Ionicons);

/**
 * This component is responsible for rendering the fields to create
 * or edit a lesson.
 *
 * @returns {ReactNode} The lesson form component.
 */
export const LessonForm = (): ReactNode => {
    const lessonPlaceholders = placeholdersService.lessonsPlaceholders;

    const router = useRouter();

    const { selectedLesson, saveLesson, updateLesson } = useLessons();
    const { hasRecord, isRecording, record, recordFormField } = useVoiceRecorder();
    const { translate } = useTranslation();
    const { activeFormField, userInterface, hasActiveFormField, setActiveFormField } = useUI();

    const buttonText = (selectedLesson.id === '')
        ? translate('forms.actions.save')
        : translate('forms.actions.update');

    /**
     * If the selectedLesson.id is an empty string, then saveLesson, otherwise updateLesson.
     *
     * @param {LessonFormValues} formValues - LessonFormValues
     * @return {void} This function does not return any value.
     */
    const handleSaveOrUpdate = async (values: LessonFormValues): Promise<void> => {
        const handleSuccess = (): void => {
            reset();
            router.back();
        }

        const action = (selectedLesson.id === '')
            ? saveLesson({ values, utils: { onSuccess: handleSuccess } })
            : updateLesson({ values, utils: { onSuccess: router.back } });

        await Promise.resolve(action)
    }

    const { isLoading, executeAsyncAction } = useAsyncAction(handleSaveOrUpdate);

    const { handleChange, handleSubmit, reset, setFieldValue, values } = useAppForm<LessonFormValues>({
        defaultValues: {
            description: selectedLesson.description,
            nextLesson: new Date(selectedLesson.nextLesson)
        },
        resolver: zodResolver(generateLessonFormSchema())
    });

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<LessonFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<LessonFormValues>): void => {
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
        setFieldValue(activeFormField as keyof LessonFormValues, record);
    }, [ activeFormField, hasActiveFormField, hasRecord, record, setFieldValue ]);

    return (
        <View style={[ themeStyles.formContainer, styles.containerSpacing ]}>

            {/* Description field */}
            <FormField
                controlStyle={ styles.multilineControl }
                editable={ !isLoading }
                inputStyle={ styles.descriptionInput }
                label={ translate('forms.labels.lessons.description') }
                multiline
                numberOfLines={ 9 }
                onChangeText={ handleChange('description') }
                onFocus={ () => setActiveFormField('description') }
                placeholder={ lessonPlaceholders.DESCRIPTION }
                rightIcon={
                    <MicrophoneBtn
                        disabled={ isLoading || isRecording }
                        isRecording={ isRecording && activeFormField === 'description' }
                        onPress={ () => recordFormField('description') }
                    />
                }
                value={ values.description }
            />

            {/* Next lesson field */}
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
                    label={ translate('forms.labels.lessons.nextLesson') }
                    mode="date"
                    onChangeDate={ (date) => setFieldValue('nextLesson', timeAdapter.toDate(date)) }
                    placeholder={ lessonPlaceholders.SELECT_DAY }
                    style={ themeStyles.formSpacing }
                    value={ values.nextLesson.toISOString() }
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
                    label={ translate('forms.labels.lessons.nextLesson') }
                    onChangeDate={ (date) => setFieldValue('nextLesson', timeAdapter.toDate(date)) }
                    style={ themeStyles.formSpacing }
                    value={ values.nextLesson.toISOString() }
                />
            ) }

            {/* Submit button */}
            <Button
                disabled={ isLoading }
                icon={
                    (isLoading) && (
                        <UniActivityIndicator
                            uniProps={ (theme) => ({
                                color: theme.colors.contentHeader,
                                size: theme.fontSizes.icon
                            }) }
                        />
                    )
                }
                onPress={ handlePress }
                text={ buttonText }
            />

            <View style={{ flex: 1 }} />
        </View>
    );
}