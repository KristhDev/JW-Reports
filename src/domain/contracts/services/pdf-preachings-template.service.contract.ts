import { PreachingsTemplateOptions } from '@domain/types';

export abstract class PdfPreachingsTemplateServiceContract {
    public abstract generate(options: PreachingsTemplateOptions): string;
}