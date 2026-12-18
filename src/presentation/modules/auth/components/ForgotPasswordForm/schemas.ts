import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Validation schema to forgot password */
export const generateForgotPasswordFormSchema = () => {
    const authMessages = messagesService.authMessages;

    return z.object({
        email: z.string({ error: authMessages.EMAIL_EMPTY })
            .min(1, authMessages.EMAIL_EMPTY)
            .email(authMessages.EMAIL_INVALID)
    });
}
