import { ItemOption, ParticipateInMinistryItem } from '@domain/types';

export abstract class PublisherServiceContract {
    public abstract get MINISTRY_PARTICIPATIONS(): ParticipateInMinistryItem[];
    public abstract get PIONERS_OPTIONS(): ItemOption[];
    public abstract get TABLE_PREACHING_HEADERS(): string[];
}