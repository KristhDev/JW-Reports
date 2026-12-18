/* DI */
import {
    externalStorageAdapter,
    pdfAdapter,
    timeAdapter,
    preachingService,
    preachingReportService,
    messagesService,
    pdfPreachingsTemplateService,
    toasterAdapter
} from '@config/di';

/* Stores */
import { INIT_PREACHING, useStore } from '@application/stores';

/* Dtos */
import { CreatePreachingDto, UpdatePreachingDto } from '@domain/dtos';

/* Types */
import type { PreachingFormValues } from '@domain/types';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { SaveOrUpdatePreachingOptions } from '../interfaces';
import { UtilFunctions } from '@shared/interfaces';

/**
 * Hook to management preaching of store with state and actions
 */
const usePreaching = () => {
    const authMessages = messagesService.authMessages;
    const preachingMessages = messagesService.preachingMessages;

    const isPreachingsExporting = useStore((state) => state.isPreachingsExporting);
    const isPreachingsLoading = useStore((state) => state.isPreachingsLoading);
    const preachings = useStore((state) => state.preachings);
    const selectedDate = useStore((state) => state.selectedDate);
    const selectedPreaching = useStore((state) => state.selectedPreaching);
    const user = useStore((state) => state.user);

    const { checkIsAuthenticated: isAuthenticated } = useAuth();
    const { hasWifiConnection } = useNetwork();
    const { translate } = useTranslation();

    const addPreaching = useStore((state) => state.addPreaching);
    const removePreaching = useStore((state) => state.removePreaching);
    const clearPreaching = useStore((state) => state.clearPreaching);
    const setIsPreachingsExporting = useStore((state) => state.setIsPreachingsExporting);
    const setIsPreachingsLoading = useStore((state) => state.setIsPreachingsLoading);
    const setPreachings = useStore((state) => state.setPreachings);
    const setSelectedDateAction = useStore((state) => state.setSelectedDate);
    const setSelectedPreaching = useStore((state) => state.setSelectedPreaching);
    const updatePreachingState = useStore((state) => state.updatePreaching);

    const setSelectedDate = (date: string | number | Date) => setSelectedDateAction(timeAdapter.toISOString(date));

    /**
     * Resets the selected preaching to the initial state with the current date
     * and the current time
     *
     * @return {void} This function does not return anything
     */
    const resetSelectedPreaching = (): void => {
        setSelectedPreaching({
            ...INIT_PREACHING,
            day: new Date().toString(),
            initHour: new Date().toString(),
            finalHour: new Date().toString()
        });
    }

    /**
     * This function checks if the selected preaching can be altered.
     * If there is no selected preaching or the user does not own the preaching, it returns false.
     *
     * @param {string} unSelectMsg - The message to display if no preaching is selected.
     * @param {() => void} [onError] - Optional callback executed when the check fails.
     * @returns {boolean} Returns true if the preaching can be altered, otherwise false.
     */
    const canAlteratePreaching = (unSelectMsg: string, onError?: () => void): boolean => {
        if (selectedPreaching.id === '') {
            onError && onError();
            toasterAdapter.showToast(unSelectMsg);

            return false;
        }

        if (selectedPreaching.userId !== user.id) {
            onError && onError();
            toasterAdapter.showToast(authMessages.UNAUTHORIZED);

            return false;
        }

        return true;
    }

    /**
     * This function is to delete a preaching day and return to the previous screen.
     *
     * @param {UtilFunctions} utils - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const deletePreaching = async (utils: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onError);
        if (!isAuth) return;

        const canAlterate = canAlteratePreaching(preachingMessages.UNSELECTED_DELETE, utils?.onError);
        if (!canAlterate) return;

        try {
            await preachingService.delete(selectedPreaching.id, user.id);
            removePreaching(selectedPreaching.id);

            resetSelectedPreaching();

            toasterAdapter.showToast(preachingMessages.DELETED_SUCCESS);
            utils?.onSuccess?.();
        }
        catch (error) {
            toasterAdapter.showError(error);
            utils?.onError?.();
        }
        finally {
            utils?.onFinish?.();
        }
    }

    /**
     * Export all preachings to a PDF file and save it to the user's download directory.
     *
     * @param {boolean} showStatusMessage - If true, it will show a status message to the user.
     * @return {Promise<void>} This function does not return anything.
     */
    const exportPreachings = async (showStatusMessage: boolean = true): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsPreachingsExporting(true);

        try {
            const allPreachings = await preachingService.getAllByUserId(user.id);

            const preachingsGrouped = preachingReportService.groupByMonthAndYear(allPreachings);
            const reportsPreaching = preachingsGrouped.map(group => preachingReportService.generatePreachingReportForExport(group));

            const fileName = translate('pdf.fileNames.preaching', { name: `${ user.name }_${ user.surname }` });
            const preachingsTemplate = pdfPreachingsTemplateService.generate({ fullName: `${ user.name } ${ user.surname }`, reports: reportsPreaching });

            const pdfPath = await pdfAdapter.writeFromHTML({ fileName, html: preachingsTemplate, width: 480 });
            await externalStorageAdapter.moveFileOfInternalExtorage({ filePath: pdfPath, mimeType: 'application/pdf' });

            if (showStatusMessage) toasterAdapter.showToast(preachingMessages.EXPORTED_SUCCESS, { toastStyle: { bottom: 8 } });
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsPreachingsExporting(false);
        }
    }

    /**
     * Load preachings from the database and set them in the state.
     *
     * @param {Date} date - Date of preaching (month)
     * @return {Promise<void>} This function does not return anything.
     */
    const loadPreachings = async (date: string | number | Date): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsPreachingsLoading(true);

        try {
            const preachings = await preachingService.getByUserIdAndMonth(user.id, date);
            setPreachings(preachings);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsPreachingsLoading(false);
        }
    }

    /**
     * This function is to save the preaching day and return to the previous screen.
     *
     * @param {SaveOrUpdatePreachingOptions} options - Options object with `values` (preaching form values)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const savePreaching = async ({ values, utils }: SaveOrUpdatePreachingOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        try {
            const createDto = CreatePreachingDto.create({ ...values, userId: user.id });
            const result = await preachingService.create(createDto);

            const preachingMonth = timeAdapter.format(result.day, timeAdapter.formats.MONTH_NAME);
            const selectedDateMonth = timeAdapter.format(selectedDate, timeAdapter.formats.MONTH_NAME);

            if (preachingMonth === selectedDateMonth) addPreaching(result);

            toasterAdapter.showToast(preachingMessages.ADDED_SUCCESS);
            utils?.onSuccess?.();
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish?.();
        }
    }

    /**
     * This function is to update the preaching day and return to the previous screen.
     *
     * @param {SaveOrUpdatePreachingOptions} options - Options object with `values` (preaching form values)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const updatePreaching = async ({ values, utils }: SaveOrUpdatePreachingOptions): Promise<void> => {
        const wifi = hasWifiConnection();
        if (!wifi) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        const canAlterate = canAlteratePreaching(preachingMessages.UNSELECTED_UPDATE);
        if (!canAlterate) return;

        try {
            const updateDto = UpdatePreachingDto.create(values);
            const preaching = await preachingService.update(selectedPreaching.id, user.id, updateDto);

            updatePreachingState(preaching);
            resetSelectedPreaching();

            toasterAdapter.showToast(preachingMessages.UPDATED_SUCCESS);
            utils?.onSuccess?.();
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish?.();
        }
    }

    return {
        // State
        isPreachingsExporting,
        isPreachingsLoading,
        preachings,
        selectedDate,
        selectedPreaching,

        // Actions
        clearPreaching,
        setIsPreachingsLoading,
        setSelectedDate,
        setSelectedPreaching,

        // Functions
        deletePreaching,
        exportPreachings,
        loadPreachings,
        savePreaching,
        updatePreaching
    }
}

export default usePreaching;