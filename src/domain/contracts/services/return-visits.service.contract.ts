import { CompleteReturnVisitDto, CreateReturnVisitDto, UpdateReturnVisitDto } from '@domain/dtos';

import { ReturnVisitEntity } from '@domain/entities';

import { PaginateOptions, ReturnVisitFilterItem } from '@domain/types';
import { ReturnVisitFilter } from '@domain/types';

export abstract class ReturnVisitsServiceContract {
    public abstract get returnVisitsFiltersItems(): ReturnVisitFilterItem[];
    public abstract complete(id: string, userId: string, completeReturnVisitDto: CompleteReturnVisitDto): Promise<ReturnVisitEntity>;
    public abstract create(createReturnVisitDto: CreateReturnVisitDto): Promise<ReturnVisitEntity>;
    public abstract delete(id: string, userId: string): Promise<void>;
    public abstract paginateByUserId(userId: string, options: PaginateOptions<ReturnVisitFilter>): Promise<ReturnVisitEntity[]>;
    public abstract getAllByUserId(userId: string): Promise<ReturnVisitEntity[]>;
    public abstract getLastByUserId(userId: string): Promise<ReturnVisitEntity>;
    public abstract update(id: string, userId: string, updateReturnVisitDto: UpdateReturnVisitDto): Promise<ReturnVisitEntity>;
}