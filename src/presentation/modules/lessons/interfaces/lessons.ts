import type { LessonFormValues } from '@domain/types';
import { UtilFunctions } from '@shared/interfaces';

export type { LessonFormValues };

export interface SaveOrUpdateLessonOptions {
    values: LessonFormValues;
    utils?: UtilFunctions;
}
