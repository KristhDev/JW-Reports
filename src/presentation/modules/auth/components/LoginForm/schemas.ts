import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Validation schema for login values (email and password) */
export const generateLoginFormSchema = () => {
    const authMessages = messagesService.authMessages;

    return z.object({
        email: z.string({ error: authMessages.EMAIL_EMPTY })
            .min(1, authMessages.EMAIL_EMPTY)
            .email(authMessages.EMAIL_INVALID),

        password: z.string({ error: authMessages.PASSWORD_EMPTY })
            .min(1, authMessages.PASSWORD_EMPTY)
            .min(6, authMessages.PASSWORD_MIN_LENGTH)
    });
}
