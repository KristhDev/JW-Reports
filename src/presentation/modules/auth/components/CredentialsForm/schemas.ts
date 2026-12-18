import { z } from 'zod';

import { messagesService } from '@config/di';

/* Validation schema for new email */
export const generateEmailFormSchema = (email: string) => {
    const authMessages = messagesService.authMessages;

    return z.object({
        email: z.string({ error: authMessages.EMAIL_EMPTY })
            .min(1, authMessages.EMAIL_EMPTY)
            .email(authMessages.EMAIL_INVALID)
            .refine(value => value !== email, authMessages.EMAIL_UPDATE_UNCHANGED)
    });
}

/* Validation schema for new password */
export const generatePasswordFormSchema = () => {
    const authMessages = messagesService.authMessages;

    return z.object({
        password: z.string({ error: authMessages.PASSWORD_EMPTY })
            .min(1, authMessages.PASSWORD_EMPTY)
            .min(6, authMessages.PASSWORD_MIN_LENGTH),

        confirmPassword: z.string({ error: authMessages.CONFIRM_PASSWORD_EMPTY })
            .min(1, authMessages.CONFIRM_PASSWORD_EMPTY),
    }).superRefine((values, ctx) => {
        if (values.confirmPassword !== values.password) {
            ctx.addIssue({
                code: 'custom',
                message: authMessages.PASSWORD_NOT_MATCH,
                path: [ 'confirmPassword' ]
            });
        }
    });
}
