/* Config */
import i18n from '@config/i18n';

import type { TranslationKeys } from '@infrastructure/i18n/i18n.types';

/* Contracts */
import { TranslationAdapterContract } from '@domain/contracts/adapters';

export class TranslationAdapter implements TranslationAdapterContract {
    public translate(key: TranslationKeys, replacements?: Record<string, string | number>): string {
        return i18n.t(key, replacements ?? {});
    }
}