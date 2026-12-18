import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { resources } from '@infrastructure/i18n/i18n.types';

i18n.use(initReactI18next).init({
    defaultNS: 'translation',
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false
    },
    lng: 'en',
    resources
});

export default i18n;