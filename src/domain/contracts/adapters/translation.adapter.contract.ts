import { TranslationKeys } from '@domain/types';

export abstract class TranslationAdapterContract {
    public abstract translate(key: TranslationKeys, replacements?: Record<string, string | number>): string
}