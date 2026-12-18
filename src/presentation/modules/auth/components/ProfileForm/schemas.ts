import { z } from 'zod';

/* Config */
import { messagesService, publisherService } from '@config/di';

/* Validation schema for profile values */
export const generateProfileFormSchema = () => {
    const authMessages = messagesService.authMessages;
    const pionerMessages = messagesService.pionerMessages;
    const PIONERS_OPTIONS = publisherService.PIONERS_OPTIONS;

    return z.object({
        name: z.string({ error: authMessages.NAME_EMPTY })
            .min(1, authMessages.NAME_EMPTY)
            .min(2, authMessages.NAME_MIN_LENGTH),

        surname: z.string({ error: authMessages.SURNAME_EMPTY })
            .min(1, authMessages.SURNAME_EMPTY)
            .min(2, authMessages.SURNAME_MIN_LENGTH),

        pioner: z.string({ error: pionerMessages.PIONER_EMPTY })
            .min(1, pionerMessages.PIONER_EMPTY)
            .refine(
                value => PIONERS_OPTIONS.some(option => option.value === value),
                pionerMessages.PIONER_INVALID
            ),

        hoursRequirement: z.any(),

        hoursLDC: z.any(),
    });
}
