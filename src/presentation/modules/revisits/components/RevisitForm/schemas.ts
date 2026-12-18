import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Utils */
import { requiredMinString } from '@utils';

/* Validation schema of revisit */
export const generateRevisitFormSchema = () => {
    const revisitsMessages = messagesService.revisitsMessages;

    return z.object({
        personName: requiredMinString(
            2,
            revisitsMessages.PERSON_NAME_REQUIRED,
            revisitsMessages.PERSON_NAME_MIN_LENGTH
        ),

        about: requiredMinString(
            10,
            revisitsMessages.ABOUT_REQUIRED,
            revisitsMessages.ABOUT_MIN_LENGTH
        ),

        address: requiredMinString(
            10,
            revisitsMessages.ADDRESS_REQUIRED,
            revisitsMessages.ADDRESS_MIN_LENGTH
        ),

        nextVisit: z.date({ error: revisitsMessages.NEXT_VISIT_REQUIRED }),
    });
}
