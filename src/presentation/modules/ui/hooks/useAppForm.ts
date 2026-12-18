import { useForm, UseFormProps, UseFormReturn } from 'react-hook-form';

/**
 * Wrapper around react-hook-form's useForm that exposes the current form
 * values, a setFieldValue helper that validates on change and a handleChange
 * factory compatible with the previous Formik API.
 *
 * @param {UseFormProps<TFieldValues>} options - The options of the form.
 * @return {UseFormReturn<TFieldValues>} The form methods and helpers.
 */
const useAppForm = <TFieldValues extends object>(options?: UseFormProps<TFieldValues>) => {
    const form = useForm<TFieldValues>({ mode: 'onChange', ...options });
    const values = form.watch();

    /**
     * Sets the value of a form field and triggers its validation.
     *
     * @param {keyof TFieldValues & string} field - The name of the field.
     * @param {unknown} value - The value to set.
     * @return {void} This function does not return anything.
     */
    const setFieldValue = (field: keyof TFieldValues & string, value: unknown): void => {
        form.setValue(field as never, value as never, { shouldValidate: true });
    };

    /**
     * Returns an onChangeText handler that sets the value of the given field.
     *
     * @param {keyof TFieldValues & string} field - The name of the field.
     * @return {(text: string) => void} The change handler of the field.
     */
    const handleChange = (field: keyof TFieldValues & string) => (text: string): void => {
        setFieldValue(field, text);
    };

    return {
        ...form,
        values,
        setFieldValue,
        handleChange
    } as UseFormReturn<TFieldValues> & {
        values: TFieldValues;
        setFieldValue: (field: keyof TFieldValues & string, value: unknown) => void;
        handleChange: (field: keyof TFieldValues & string) => (text: string) => void;
    };
}

export default useAppForm;
