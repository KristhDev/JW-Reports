import { z } from 'zod';

/* Config */
import { messagesService } from '@config/di';

/* Utils */
import { requiredMinString } from '@utils';

 /* Validation schema for course */
export const generateCourseFormSchema = () => {
    const coursesMessages = messagesService.coursesMessages;

    return z.object({
        personName: requiredMinString(
            2,
            coursesMessages.PERSON_NAME_REQUIRED,
            coursesMessages.PERSON_NAME_MIN_LENGTH
        ),

        personAbout: requiredMinString(
            10,
            coursesMessages.PERSON_ABOUT_REQUIRED,
            coursesMessages.PERSON_ABOUT_MIN_LENGTH
        ),

        personAddress: requiredMinString(
            10,
            coursesMessages.PERSON_ADDRESS_REQUIRED,
            coursesMessages.PERSON_ADDRESS_MIN_LENGTH
        ),

        publication: requiredMinString(
            5,
            coursesMessages.PUBLICATION_REQUIRED,
            coursesMessages.PUBLICATION_MIN_LENGTH
        ),
    });
}
