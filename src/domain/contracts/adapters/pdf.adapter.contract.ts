import { WriteFromHtmlOptions } from '@domain/types';

export abstract class PDFAdapterContract {
    public abstract writeFromHTML(options: WriteFromHtmlOptions): Promise<string>;
}