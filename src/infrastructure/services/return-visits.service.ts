/* Config */
import { supabase } from '@infrastructure/supabase';

/* Entities */
import { INIT_RETURN_VISIT } from '@domain/entities';

/* Contracts */
import { TranslationAdapterContract } from '@domain/contracts/adapters';
import { ReturnVisitsServiceContract } from '@domain/contracts/services';

/* DTOs */
import { CompleteReturnVisitDto, CreateReturnVisitDto, UpdateReturnVisitDto } from '@domain/dtos';

/* Entities */
import { ReturnVisitEntity } from '@domain/entities';

/* Errors */
import { RequestError } from '@domain/errors';

/* Mappers */
import { ReturnVisitMapper } from '@domain/mappers';

/* Interfaces */
import { PaginateOptions, ReturnVisitEndpoint, ReturnVisitFilterItem } from '@domain/types';
import { ReturnVisitFilter } from '@domain/types';

export class ReturnVisitsService implements ReturnVisitsServiceContract {
    constructor (
        private readonly translationAdapter: TranslationAdapterContract
    ) {}

    public get returnVisitsFiltersItems(): ReturnVisitFilterItem[] {
        return [
            {
                label: this.translationAdapter.translate('filters.returnVisits.all'),
                value: 'all'
            },
            {
                label: this.translationAdapter.translate('filters.returnVisits.visited'),
                value: 'visited'
            },
            {
                label: this.translationAdapter.translate('filters.returnVisits.unvisited'),
                value: 'unvisited'
            }
        ];
    }

    /**
     * Completes a return visit by updating the given fields.
     *
     * @param {string} id - The id of the return visit to update.
     * @param {string} userId - The id of the user that owns the return visit.
     * @param {CompleteReturnVisitDto} dto - The data to update the return visit with.
     * @returns {Promise<ReturnVisitEntity>} The updated return visit.
     * @throws {RequestError} If the request fails.
     */
    public async complete(id: string, userId: string, dto: CompleteReturnVisitDto): Promise<ReturnVisitEntity> {
        const result = await supabase.from('return_visits')
            .update(dto.toPayload())
            .eq('id', id)
            .eq('user_id', userId)
            .select<'*', ReturnVisitEndpoint>()
            .single();

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }

        return ReturnVisitMapper.toEntity(result.data);
    }

    /**
     * Creates a new return visit with the given data.
     *
     * @param {CreateReturnVisitDto} dto - The data to create the return visit with.
     * @returns {Promise<ReturnVisitEntity>} A promise that resolves with the created return visit
     */
    public async create(dto: CreateReturnVisitDto): Promise<ReturnVisitEntity> {
        const result = await supabase.from('return_visits')
            .insert(dto.toPayload())
            .select<'*', ReturnVisitEndpoint>()
            .single();

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }

        return ReturnVisitMapper.toEntity(result.data);
    }

    /**
     * Deletes a return visit with the given id from the given user.
     *
     * @param {string} id - The id of the return visit to delete.
     * @param {string} userId - The id of the user that owns the return visit.
     * @returns {Promise<void>} A promise that resolves when the return visit is deleted.
     * @throws {RequestError} If the request fails.
     */
    public async delete(id: string, userId: string): Promise<void> {
        const result = await supabase.from('return_visits')
            .delete()
            .eq('id', id)
            .eq('user_id', userId);

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }
    }

    /**
     * Paginates return visits for a specific user based on the given options.
     *
     * @param {string} userId - The ID of the user whose return visits are to be paginated.
     * @param {PaginateOptions<ReturnVisitFilter>} options - The options to filter and paginate return visits.
     * - filter: Specifies the return visit filter - 'visited' or 'unvisited'.
     * - search: A search string to filter return visits by name, about, or address.
     * - pagination: Contains 'from' and 'to' indices for pagination.
     * @returns {Promise<ReturnVisitEntity[]>} A promise that resolves to an array of return visits for the user.
     * @throws {RequestError} If there is an error in fetching the return visits.
     */
    public async paginateByUserId(userId: string, options: PaginateOptions<ReturnVisitFilter>): Promise<ReturnVisitEntity[]> {
        const returnVisitsPromise = supabase.from('return_visits')
            .select<'*', ReturnVisitEndpoint>()
            .eq('user_id', userId);

        if (options.filter === 'visited') returnVisitsPromise.eq('done', true);
        else if (options.filter === 'unvisited') returnVisitsPromise.eq('done', false);

        if (options.search.trim().length > 0) {
            let searchQuery = `person_name.ilike.%${ options.search }%,`;
            searchQuery += `about.ilike.%${ options.search }%,`;
            searchQuery += `address.ilike.%${ options.search }%`;

            returnVisitsPromise.or(searchQuery);
        }

        returnVisitsPromise.order('next_visit', { ascending: false })
            .order('created_at', { ascending: false })
            .range(options.pagination.from, options.pagination.to);

        const result = await returnVisitsPromise;

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }

        return result.data.map(ReturnVisitMapper.toEntity);
    }

    /**
     * Retrieves all return visits for a specific user.
     *
     * @param {string} userId - The ID of the user whose return visits are to be retrieved.
     * @returns {Promise<ReturnVisitEntity[]>} A promise that resolves to an array of return visits for the user.
     * @throws {RequestError} If there is an error in fetching the return visits.
     */
    public async getAllByUserId(userId: string): Promise<ReturnVisitEntity[]> {
        const result = await supabase.from('return_visits')
            .select<'*', ReturnVisitEndpoint>()
            .eq('user_id', userId)
            .order('next_visit', { ascending: false })
            .order('created_at', { ascending: false });

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }

        return result.data.map(ReturnVisitMapper.toEntity);
    }

    /**
     * Gets the last return visit of a user with the given id.
     *
     * @param {string} userId - The id of the user whose last return visit to get.
     * @returns {Promise<ReturnVisitEntity>} A promise that resolves with the last return visit
     * or a RequestError if something goes wrong.
     */
    public async getLastByUserId(userId: string): Promise<ReturnVisitEntity> {
        const result = await supabase.from('return_visits')
            .select<'*', ReturnVisitEndpoint>('*')
            .eq('user_id', userId)
            .order('next_visit', { ascending: false })
            .limit(1);

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }

        return (result.data && result.data?.length > 0) 
            ? ReturnVisitMapper.toEntity(result.data[0])
            : INIT_RETURN_VISIT;
    }

    /**
     * Updates a return visit with the given id and user id and returns the updated return visit.
     *
     * @param {string} id - The id of the return visit to update.
     * @param {string} userId - The id of the user who owns the return visit to update.
     * @param {UpdateReturnVisitDto} dto - The update return visit dto.
     * @returns {Promise<ReturnVisitEntity>} A promise that resolves with the updated return visit
     */
    public async update(id: string, userId: string, dto: UpdateReturnVisitDto): Promise<ReturnVisitEntity> {
        const result = await supabase.from('return_visits')
            .update(dto.toPayload())
            .eq('id', id)
            .eq('user_id', userId)
            .select<'*', ReturnVisitEndpoint>()
            .single();

        if (result.error) {
            throw new RequestError(
                result.error.message,
                result.status || 400,
                result.error.code
            );
        }

        return ReturnVisitMapper.toEntity(result.data);
    }
}