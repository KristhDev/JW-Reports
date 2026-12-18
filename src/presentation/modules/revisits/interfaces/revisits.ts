/* Models */
import { ImageModel } from '@domain/models';
import type { RevisitFilter, RevisitFormValues } from '@domain/types';
import { UtilFunctions } from '@shared/interfaces';

/* Interfaces */
import { LoadResourcesOptions } from '@ui/interfaces';

export type { RevisitFilter, RevisitFormValues };

/**
 * Defining the structure of the SaveRevisitOptions object.
 *
 * @property {RevisitFormValues & { image: ImageModel | null }} revisitValues - This is the revisit values to save.
 */
export interface SaveRevisitOptions {
    values: RevisitFormValues & { image: ImageModel | null };
    successMessage: string;
    utils?: UtilFunctions;
}

/**
 * Defining the structure of the UpdateRevisitOptions object.
 *
 * @property {Image | undefined} image - This is the image of the revisit.
 * @property {RevisitFormValues} revisitValues - This is the revisit values to update.
 */
export interface UpdateRevisitOptions {
    values: RevisitFormValues & { image: ImageModel | null };
    utils?: UtilFunctions;
}

/* Extending the LoadResourcesOptions interface. */
export interface loadRevisitsOptions extends LoadResourcesOptions {
    filter: RevisitFilter;
}
