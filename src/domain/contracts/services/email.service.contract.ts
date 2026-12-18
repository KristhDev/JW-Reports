import { SendEmailOptions } from '@domain/types';

export abstract class EmailServiceContract {
    public abstract init(): void;
    public abstract send(options: SendEmailOptions): Promise<void>;
}