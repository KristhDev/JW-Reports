import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Validation schema of feedback */
export const generateReportErrorFormSchema = () => {
    const emailMessages = messagesService.emailMessages;

    return z.object({
        message: z.string({ error: emailMessages.MESSAGE_REQUIRED })
            .min(1, emailMessages.MESSAGE_REQUIRED)
            .min(10, emailMessages.MESSAGE_MIN_LENGTH)
    });
}
