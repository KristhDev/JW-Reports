import { z } from 'zod';

/* Dependencies */
import { messagesService } from '@config/di';

/* Utils */
import { requiredMinString } from '@utils';

export const generateNewRevisitFormSchema = () => {
    const revisitsMessages = messagesService.revisitsMessages;

    return z.object({
        about: requiredMinString(
            10,
            revisitsMessages.ABOUT_REQUIRED,
            revisitsMessages.ABOUT_MIN_LENGTH
        ),

        nextVisit: z.date({ error: revisitsMessages.NEXT_VISIT_REQUIRED }),
    });
}
