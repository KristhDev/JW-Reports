import type { ItemOption, Languages } from '../types';

export const LANGUAGE_OPTIONS: ItemOption[] = [
    { label: 'Español', value: 'es' },
    { label: 'English', value: 'en' }
];

export const languagesCodes: Record<Uppercase<Languages>, Languages> = {
    EN: 'en',
    ES: 'es'
}

export const validLanguagesCodes: Languages[] = [
    'en',
    'es'
];
