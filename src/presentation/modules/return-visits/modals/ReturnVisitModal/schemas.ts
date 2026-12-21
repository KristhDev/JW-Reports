import { z } from 'zod';

/* Dependencies */
import { messagesService } from '@config/di';

/* Utils */
import { requiredMinString } from '@utils';

export const generateNewReturnVisitFormSchema = () => {
    const returnVisitsMessages = messagesService.returnVisitsMessages;

    return z.object({
        about: requiredMinString(
            10,
            returnVisitsMessages.ABOUT_REQUIRED,
            returnVisitsMessages.ABOUT_MIN_LENGTH
        ),

        nextVisit: z.date({ error: returnVisitsMessages.NEXT_VISIT_REQUIRED }),
    });
}
