import { ReturnVisitsTemplateOptions } from '@domain/types';

export abstract class PdfReturnVisitsTemplateServiceContract {
    public abstract generate(options: ReturnVisitsTemplateOptions): Promise<string>;
}