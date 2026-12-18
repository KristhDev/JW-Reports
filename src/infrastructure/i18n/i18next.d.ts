import { Resources } from './i18n.types';

declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'translation';
        resources: Resources['en']['translation'];
    }
}