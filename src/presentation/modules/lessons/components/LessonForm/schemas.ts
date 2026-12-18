import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Utils */
import { requiredMinString } from '@utils';

export const generateLessonFormSchema = () => {
    const lessonsMessages = messagesService.lessonsMessages;

    return z.object({
        description: requiredMinString(
            10,
            lessonsMessages.DESCRIPTION_REQUIRED,
            lessonsMessages.DESCRIPTION_MIN_LENGTH
        ),

        nextLesson: z.date({ error: lessonsMessages.NEXT_LESSON_REQUIRED }),
    });
}
