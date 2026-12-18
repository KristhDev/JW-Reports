import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Validation schema for register values */
export const generateRegisterFormSchema = () => {
    const authMessages = messagesService.authMessages;

    return z.object({
        name: z.string({ error: authMessages.NAME_EMPTY })
            .min(1, authMessages.NAME_EMPTY)
            .min(2, authMessages.NAME_MIN_LENGTH),

        surname: z.string({ error: authMessages.SURNAME_EMPTY })
            .min(1, authMessages.SURNAME_EMPTY)
            .min(2, authMessages.SURNAME_MIN_LENGTH),

        email: z.string({ error: authMessages.EMAIL_EMPTY })
            .min(1, authMessages.EMAIL_EMPTY)
            .email(authMessages.EMAIL_INVALID),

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
