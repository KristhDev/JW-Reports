import { FieldErrors } from 'react-hook-form';
import { z } from 'zod';

/**
 * Builds a required zod string schema with a minimum length. It matches
 * the previous yup rules `string().min(n, msg).required(reqMsg)` where an
 * empty or missing value shows the required message and a shorter value
 * shows the minimum length message.
 *
 * @param {number} minLength - The minimum accepted length.
 * @param {string} requiredMessage - The message for empty or missing values.
 * @param {string} minMessage - The message for values shorter than minLength.
 * @return {z.ZodString} The configured zod string schema.
 */
export const requiredMinString = (minLength: number, requiredMessage: string, minMessage: string) =>
    z.string({ error: requiredMessage })
        .min(1, requiredMessage)
        .min(minLength, minMessage);

/**
 * Flattens react-hook-form errors into a plain object of field names to
 * messages so they can be displayed with toasterAdapter.showFormError.
 *
 * @param {FieldErrors<T>} errors - The errors object returned by useForm.
 * @return {Record<string, string>} A flat object with the first message of each field.
 */
export const flattenFormErrors = <T extends object>(errors: FieldErrors<T>): Record<string, string> => {
    const flattened: Record<string, string> = {};

    Object.entries(errors).forEach(([ field, error ]) => {
        if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
            flattened[field] = error.message;
        }
    });

    return flattened;
};
