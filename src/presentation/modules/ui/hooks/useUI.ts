import { useMemo } from 'react';
import { EmitterSubscription, Keyboard } from 'react-native';
import { useTranslation as useTranslationI18Next } from 'react-i18next';

/* DI */
import { localizationAdapter, timeAdapter } from '@config/di';

/* Stores */
import { useStore } from '@application/stores';

/* Constants */
import { languagesCodes, validLanguagesCodes } from '@application/constants/utils';

/* Interfaces */
import { Languages } from '@infrastructure/interfaces';

const useUI = () => {
    const activeFormField = useStore((state) => state.activeFormField);
    const isAppReady = useStore((state) => state.isAppReady);
    const isDataExporting = useStore((state) => state.isDataExporting);
    const keyboard = useStore((state) => state.keyboard);
    const recordedAudio = useStore((state) => state.recordedAudio);
    const userInterface = useStore((state) => state.userInterface);

    const setIsAppReady = useStore((state) => state.setIsAppReady);
    const setActiveFormField = useStore((state) => state.setActiveFormField);
    const setIsDataExporting = useStore((state) => state.setIsDataExporting);
    const setKeyboard = useStore((state) => state.setKeyboard);
    const setLanguage = useStore((state) => state.setLanguage);
    const setOldDatetimePicker = useStore((state) => state.setOldDatetimePicker);
    const setRecordedAudio = useStore((state) => state.setRecordedAudio);

    const { i18n } = useTranslationI18Next();

    const hasActiveFormField = useMemo(() => activeFormField.trim().length > 0, [ activeFormField ]);

    /**
     * Listens for the 'keyboardDidHide' event and sets the 'isKeyboardVisible' state to false.
     *
     * @return {EmitterSubscription} The subscription object for the event listener.
     */
    const listenHideKeyboard = (): EmitterSubscription => {
        return Keyboard.addListener('keyboardDidHide', () => {
            setKeyboard({
                height: 0,
                isVisible: false
            });

            setActiveFormField('');
        });
    }

    /**
     * Listens for the 'keyboardDidShow' event and sets the 'isKeyboardVisible' state to true.
     *
     * @return {EmitterSubscription} The subscription object for the event listener.
     */
    const listenShowKeyboard = (): EmitterSubscription => {
        return Keyboard.addListener('keyboardDidShow', (e) => {
            setKeyboard({
                height: e.endCoordinates.height,
                isVisible: true
            });
        });
    }

    /**
     * Loads the application settings by determining the appropriate language
     * for the user interface based on device settings or stored preferences.
     * Sets the language in the state, updates the locale for internationalization,
     * and marks the application as ready.
     *
     * @return {Promise<void>} A promise that resolves when the settings are loaded and applied.
     */
    const loadSettings = async (): Promise<void> => {
        const deviceLangue = localizationAdapter.getCurrentLanguageCode();

        let language = languagesCodes.EN;
        if (userInterface?.language) language = userInterface.language;

        if (!userInterface.language && validLanguagesCodes.includes(deviceLangue as any)) {
            language = deviceLangue as Languages;
        }

        setLanguage(language);
        await i18n.changeLanguage(language);
        timeAdapter.setLocale(language);

        setIsAppReady(true);
    }

    return {
        // State
        activeFormField,
        isAppReady,
        isDataExporting,
        keyboard,
        recordedAudio,
        userInterface,

        hasActiveFormField,

        setActiveFormField,
        setLanguage,
        setRecordedAudio,
        listenHideKeyboard,
        listenShowKeyboard,
        loadSettings,
        setIsDataExporting,
        setOldDatetimePicker
    }
}

export default useUI;