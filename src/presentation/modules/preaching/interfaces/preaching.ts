import type { PreachingFormValues } from '@domain/types';
import { UtilFunctions } from '@shared/interfaces';

export type { PreachingFormValues };

export interface SaveOrUpdatePreachingOptions {
    values: PreachingFormValues;
    utils?: UtilFunctions;
}
