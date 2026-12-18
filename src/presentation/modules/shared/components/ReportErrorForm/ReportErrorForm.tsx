import { ReactNode, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldErrors } from 'react-hook-form';
import { UnistylesRuntime, withUnistyles } from 'react-native-unistyles';

/* DI */
import { toasterAdapter } from '@config/di';

/* Models */
import { ImageModel } from '@domain/models';

/* Components */
import { Button, FormField, FormImage, FormImageRef } from '@ui/components';

/* Hooks */
import { useEmail } from '../../hooks';
import { useTheme } from '@theme/hooks';
import { useAppForm, useTranslation } from '@ui/hooks';

/* Schemas */
import { generateReportErrorFormSchema } from './schemas';

/* Utils */
import { flattenFormErrors } from '@utils';
import { reportErrorDefaultImgs } from '../../utils';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

interface ReportErrorFormValues {
    message: string;
}

/**
 * This component is responsible for rendering the form to report an error.
 *
 * @return {ReactNode} The rendered form component.
 */
export const ReportErrorForm = (): ReactNode => {
    const formImageRef = useRef<FormImageRef>(null);
    const [ image, setImage ] = useState<ImageModel | null>(null);

    const { sendReportErrorEmail } = useEmail();
    const { state: { theme } } = useTheme();
    const { translate } = useTranslation();

    const { handleChange, handleSubmit, reset, values, formState: { isSubmitting } } = useAppForm<ReportErrorFormValues>({
        defaultValues: { message: '' },
        resolver: zodResolver(generateReportErrorFormSchema())
    });

    /**
     * Handles the send report error email functionality.
     *
     * @param {ReportErrorFormValues} values - The values of the form.
     * @return {Promise<void>} A promise that resolves when the email is sent.
     */
    const onSubmit = async ({ message }: ReportErrorFormValues): Promise<void> => {
        await sendReportErrorEmail({ message, image }, {
            onSuccess: (): void => {
                reset();
                setImage(null);
                formImageRef.current?.clearImage();
            }
        });
    }

    /**
     * Handles the invalid form submission by showing the first form error.
     *
     * @param {FieldErrors<ReportErrorFormValues>} errors - The errors of the form.
     * @return {void} This function does not return anything.
     */
    const handleInvalid = (errors: FieldErrors<ReportErrorFormValues>): void => {
        toasterAdapter.showFormError(flattenFormErrors(errors), { bottomOffset: UnistylesRuntime.getTheme().margins.xs });
    }

    /**
     * Handles the press event by submitting the form.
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
                label={ translate('forms.labels.shared.describeError') }
                multiline
                numberOfLines={ 8 }
                onChangeText={ handleChange('message') }
                value={ values.message }
            />

            <FormImage
                defaultImage={ reportErrorDefaultImgs[theme] }
                disabled={ isSubmitting }
                galleryButtonText={ translate('forms.actions.addImage') }
                label={ translate('forms.labels.shared.addImage') }
                onSelectImage={ setImage }
                ref={ formImageRef }
                showGalleryButton
                style={ styles.formSpacing }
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