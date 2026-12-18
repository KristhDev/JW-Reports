import { RevisitsTemplateOptions } from '@domain/types';

export abstract class PdfRevisitsTemplateServiceContract {
    public abstract generate(options: RevisitsTemplateOptions): Promise<string>;
}