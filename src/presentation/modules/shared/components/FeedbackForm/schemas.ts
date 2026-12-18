import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Validation schema of feedback */
export const generateFeedbackFormSchema = () => {
    const emailMessages = messagesService.emailMessages;

    return z.object({
        message: z.string({ error: emailMessages.MESSAGE_MIN_LENGTH })
            .min(10, emailMessages.MESSAGE_MIN_LENGTH)
    });
}
