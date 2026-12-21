import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Utils */
import { requiredMinString } from '@utils';

/* Validation schema of return visit */
export const generateReturnVisitFormSchema = () => {
    const returnVisitsMessages = messagesService.returnVisitsMessages;

    return z.object({
        personName: requiredMinString(
            2,
            returnVisitsMessages.PERSON_NAME_REQUIRED,
            returnVisitsMessages.PERSON_NAME_MIN_LENGTH
        ),

        about: requiredMinString(
            10,
            returnVisitsMessages.ABOUT_REQUIRED,
            returnVisitsMessages.ABOUT_MIN_LENGTH
        ),

        address: requiredMinString(
            10,
            returnVisitsMessages.ADDRESS_REQUIRED,
            returnVisitsMessages.ADDRESS_MIN_LENGTH
        ),

        nextVisit: z.date({ error: returnVisitsMessages.NEXT_VISIT_REQUIRED }),
    });
}
