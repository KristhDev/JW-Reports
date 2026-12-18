import { z } from 'zod';

/* Config */
import { timeAdapter, messagesService } from '@config/di';

/* Validation schema for preaching */
export const generatePreachingFormSchema = () => {
    const preachingMessages = messagesService.preachingMessages;

    return z.object({
        day: z.date({ error: preachingMessages.DAY_REQUIRED }),

        initHour: z.date({ error: preachingMessages.INIT_HOUR_REQUIRED }),

        finalHour: z.date({ error: preachingMessages.FINAL_HOUR_REQUIRED })
    }).superRefine((values, ctx) => {
        const isValidDate = (date: Date): boolean => date instanceof Date && !Number.isNaN(date.getTime());

        if (isValidDate(values.initHour) && isValidDate(values.finalHour)
            && !timeAdapter.isBefore(values.initHour, values.finalHour)) {
            ctx.addIssue({
                code: 'custom',
                message: preachingMessages.INIT_HOUR_GREATER_THAN_FINAL,
                path: [ 'initHour' ]
            });
        }
    });
}
