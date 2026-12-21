/* Models */
import { ImageModel } from '@domain/models';
import type { ReturnVisitFilter, ReturnVisitFormValues } from '@domain/types';
import { UtilFunctions } from '@shared/interfaces';

/* Interfaces */
import { LoadResourcesOptions } from '@ui/interfaces';

/**
 * Defining the structure of the SaveReturnVisitOptions object.
 *
 * @property {ReturnVisitFormValues & { image: ImageModel | null }} returnVisitValues - This is the return visit values to save.
 */
export interface SaveReturnVisitOptions {
    values: ReturnVisitFormValues & { image: ImageModel | null };
    successMessage: string;
    utils?: UtilFunctions;
}

/**
 * Defining the structure of the UpdateReturnVisitOptions object.
 *
 * @property {Image | undefined} image - This is the image of the return visit.
 * @property {ReturnVisitFormValues} returnVisitValues - This is the return visit values to update.
 */
export interface UpdateReturnVisitOptions {
    values: ReturnVisitFormValues & { image: ImageModel | null };
    utils?: UtilFunctions;
}

/* Extending the LoadResourcesOptions interface. */
export interface loadReturnVisitsOptions extends LoadResourcesOptions {
    filter: ReturnVisitFilter;
}
