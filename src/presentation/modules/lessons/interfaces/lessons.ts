import type { LessonFormValues } from '@domain/types';
import { UtilFunctions } from '@shared/interfaces';

export interface SaveOrUpdateLessonOptions {
    values: LessonFormValues;
    utils?: UtilFunctions;
}