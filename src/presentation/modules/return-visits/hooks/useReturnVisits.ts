/* Config */
import { env } from '@config/env';
import { externalStorageAdapter, messagesService, pdfAdapter, returnVisitsService, pdfReturnVisitsTemplateService, toasterAdapter } from '@config/di';

/* Constants */
import { pioners } from '@domain/constants';

/* Stores */
import { INIT_RETURN_VISIT, useStore } from '@application/stores';

/* Dtos */
import { CompleteReturnVisitDto, CreateReturnVisitDto, UpdateReturnVisitDto } from '@domain/dtos';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { useImage, useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { loadReturnVisitsOptions, SaveReturnVisitOptions, UpdateReturnVisitOptions } from '../interfaces';
import { UtilFunctions } from '@shared/interfaces';

/**
 * Hook to management return visits of store with state and actions
 */
const useReturnVisits = () => {
    const authMessages = messagesService.authMessages;
    const returnVisitsMessages = messagesService.returnVisitsMessages;

    const hasMoreReturnVisits = useStore((state) => state.hasMoreReturnVisits);
    const isLastReturnVisitLoading = useStore((state) => state.isLastReturnVisitLoading);
    const isReturnVisitsExporting = useStore((state) => state.isReturnVisitsExporting);
    const isReturnVisitsLoading = useStore((state) => state.isReturnVisitsLoading);
    const lastReturnVisit = useStore((state) => state.lastReturnVisit);
    const refreshReturnVisits = useStore((state) => state.refreshReturnVisits);
    const returnVisitFilter = useStore((state) => state.returnVisitFilter);
    const returnVisits = useStore((state) => state.returnVisits);
    const returnVisitsPagination = useStore((state) => state.returnVisitsPagination);
    const selectedReturnVisit = useStore((state) => state.selectedReturnVisit);
    const user = useStore((state) => state.user);

    const { checkIsAuthenticated: isAuthenticated } = useAuth();
    const { uploadImage, deleteImage } = useImage();
    const { hasWifiConnection } = useNetwork();
    const { translate } = useTranslation();

    const addReturnVisit = useStore((state) => state.addReturnVisit);
    const addReturnVisits = useStore((state) => state.addReturnVisits);
    const clearReturnVisits = useStore((state) => state.clearReturnVisits);
    const removeReturnVisit = useStore((state) => state.removeReturnVisit);
    const removeReturnVisits = useStore((state) => state.removeReturnVisits);
    const setHasMoreReturnVisits = useStore((state) => state.setHasMoreReturnVisits);
    const setIsLastReturnVisitLoading = useStore((state) => state.setIsLastReturnVisitLoading);
    const setIsReturnVisitsExporting = useStore((state) => state.setIsReturnVisitsExporting);
    const setIsReturnVisitsLoading = useStore((state) => state.setIsReturnVisitsLoading);
    const setLastReturnVisit = useStore((state) => state.setLastReturnVisit);
    const setRefreshReturnVisits = useStore((state) => state.setRefreshReturnVisits);
    const setReturnVisitFilter = useStore((state) => state.setReturnVisitFilter);
    const setReturnVisits = useStore((state) => state.setReturnVisits);
    const setReturnVisitsPagination = useStore((state) => state.setReturnVisitsPagination);
    const setSelectedReturnVisit = useStore((state) => state.setSelectedReturnVisit);
    const updateReturnVisitActionState = useStore((state) => state.updateReturnVisit);

    /**
     * This function checks if the user can alterate a return visit.
     *
     * @param {string} unSelectedMsg - The message to display if the return visit is not selected.
     * @param {Function} onError - The callback that will be executed if the user can't alterate the return visit.
     * @return {boolean} This function returns `true` if the user can alterate the return visit, `false` otherwise.
     */
    const canAlterateReturnVisit = (unSelectedMsg: string, onError?: () => void): boolean => {
        if (selectedReturnVisit.id === '') {
            onError && onError();
            toasterAdapter.showToast(unSelectedMsg);

            return false;
        }

        if (selectedReturnVisit.userId !== user.id) {
            onError && onError();
            toasterAdapter.showToast(authMessages.UNAUTHORIZED);

            return false;
        }

        return true;
    }

    const clearSelectedReturnVisit = (): void => {
        setSelectedReturnVisit({
            ...INIT_RETURN_VISIT,
            nextVisit: new Date().toString(),
        });
    }

    /**
     * This function is to mark a return visit as complete.
     *
     * @param {Function} onError - This callback executed when the process is failed
     * @return {Promise<string | void>} This function returns a string
     */
    const completeReturnVisit = async (onError?: () => void): Promise<string> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return '';

        const isAuth = isAuthenticated(onError);
        if (!isAuth) return '';

        const canAlterate = canAlterateReturnVisit(returnVisitsMessages.UNSELECTED_COMPLETE, onError);
        if (!canAlterate) return '';

        try {
            const completeDto = CompleteReturnVisitDto.create(true);
            const returnVisit = await returnVisitsService.complete(selectedReturnVisit.id, user.id, completeDto);

            updateReturnVisitActionState(returnVisit);
            setSelectedReturnVisit(returnVisit);

            if (user.pioner === pioners.NINGUNO && lastReturnVisit.id === selectedReturnVisit.id) setLastReturnVisit(returnVisit);

            return returnVisitsMessages.COMPLETED_SUCCESS;
        }
        catch (error) {
            onError && onError();
            toasterAdapter.showError(error);
            return '';
        }
    }

    /**
     * This function is to delete a return visit.
     *
     * @param {UtilFunctions} utils - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const deleteReturnVisit = async (utils: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onError);
        if (!isAuth) return;

        const canAlterate = canAlterateReturnVisit(returnVisitsMessages.UNSELECTED_DELETE, utils?.onError);
        if (!canAlterate) return;

        try {
            /* If return visit has a photo you have to delete it */
            if (selectedReturnVisit.photo) await deleteImage(selectedReturnVisit.photo, env.SUPABASE_RETURN_VISITS_FOLDER!);
            await returnVisitsService.delete(selectedReturnVisit.id, user.id);

            if (user.pioner === pioners.NINGUNO && lastReturnVisit.id === selectedReturnVisit.id) {
                await loadLastReturnVisit();
            }

            removeReturnVisit(selectedReturnVisit.id);

            setSelectedReturnVisit(INIT_RETURN_VISIT);
            toasterAdapter.showToast(returnVisitsMessages.DELETED_SUCCESS);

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
     * This function exports all the return visits of the user to a PDF file.
     *
     * @param {boolean} showStatusMessage - This is a flag to indicate whether to show the status message or not, default is `true`
     * @return {Promise<void>} This function does not return anything
     */
    const exportReturnVisits = async (showStatusMessage: boolean = true): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsReturnVisitsExporting(true);

        try {
            const allReturnVisits = await returnVisitsService.getAllByUserId(user.id);

            const returnVisitsTemplate = await pdfReturnVisitsTemplateService.generate({
                fullName: `${ user.name } ${ user.surname }`,
                returnVisits: allReturnVisits
            });

            const fileName = translate('pdf.fileNames.returnVisits', { name: `${ user.name }_${ user.surname }` });
            const pdfPath = await pdfAdapter.writeFromHTML({ fileName, html: returnVisitsTemplate, width: 480 });

            await externalStorageAdapter.moveFileOfInternalExtorage({
                filePath: pdfPath,
                mimeType: 'application/pdf',
            });

            if (showStatusMessage) toasterAdapter.showToast(returnVisitsMessages.EXPORTED_SUCCESS, { toastStyle: { bottom: 8 } });
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsReturnVisitsExporting(false);
        }
    }

    /**
     * Loads the last return visit from the database.
     *
     * @return {Promise<void>} - Returns a promise that resolves when the last return visit is loaded.
     */
    const loadLastReturnVisit = async (): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsLastReturnVisitLoading(true);

        try {
            const lastReturnVisit = await returnVisitsService.getLastByUserId(user.id);
            setLastReturnVisit(lastReturnVisit);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsLastReturnVisitLoading(false);
        }
    }

    /**
     * This function is to load the return visits using the options that are passed by parameter, you can
     * load them for pagination or not.
     *
     * @param {loadReturnVisitsOptions} { filter: ReturnVisitFilter, loadMore: boolean, refresh: boolean, search: string } - They are the options that are used to load the return visits:
     * - filter: It is the filter of the return visits to show them are: `all`, `unvisited`, `visited`
     * - loadMore: This flag is used to add or set the return visits that are requested, default is `false`
     * - refresh: This flag is to reset the pagination of the return visits, default is `false`
     * - search: This is a search text to search return visits, default is empty `string`
     * @return {Promise<void>} This function does not return anything.
     */
    const loadReturnVisits = async ({ filter, loadMore = false, refresh = false, search = '' }: loadReturnVisitsOptions): Promise<void> => {
        setReturnVisitFilter(filter);

        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsReturnVisitsLoading(true);

        const options = {
            filter,
            search,
            pagination: {
                from: (refresh) ? 0 : returnVisitsPagination.from,
                to: (refresh) ? 9 : returnVisitsPagination.to
            }
        }

        try {
            const returnVisits = await returnVisitsService.paginateByUserId(user.id, options);

            if (returnVisits.length >= 10) {
                setReturnVisitsPagination({
                    from: (refresh) ? 10 : returnVisitsPagination.from + 10,
                    to: (refresh) ? 19 : returnVisitsPagination.to + 10
                });
            }

            setHasMoreReturnVisits(returnVisits.length >= 10);

            if (loadMore) addReturnVisits(returnVisits);
            else setReturnVisits(returnVisits);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsReturnVisitsLoading(false);
        }
    }

    /**
     * This function is to save a return visit according to the options that are sent to you.
     *
     * @param {SaveReturnVisitOptions} options - Options object with `values` (return visit form values and image),
     * `successMessage` (message to show on success) and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const saveReturnVisit = async ({ values, successMessage, utils }: SaveReturnVisitOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        try {
            let photo = null;

            /* If image is other than undefined, an attempt is made to upload */
            if (!!values.image) photo = await uploadImage(values.image, env.SUPABASE_RETURN_VISITS_FOLDER!);
            const createDto = CreateReturnVisitDto.create({ ...values, userId: user.id, photo });
            const returnVisit = await returnVisitsService.create(createDto);

            addReturnVisit(returnVisit);
            toasterAdapter.showToast(successMessage);
            utils?.onSuccess?.();

            if (user.pioner === pioners.NINGUNO) await loadLastReturnVisit();
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish?.();
        }
    }

    /**
     * Updates a return visit with the given values and image.
     *
     * @param {UpdateReturnVisitOptions} options - Options object with `values` (return visit form values and image)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const updateReturnVisit = async ({ values, utils }: UpdateReturnVisitOptions): Promise<void> => {
        const wifi = hasWifiConnection();
        if (!wifi) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        const canAlterate = canAlterateReturnVisit(returnVisitsMessages.UNSELECTED_UPDATE);
        if (!canAlterate) return;

        const { image, ...restValues } = values;

        try {
            let photo = selectedReturnVisit.photo;

            /* If image is other than undefined, an attempt is made to upload */
            if (!!image) {

                /* If return visit has an image you have to delete it to update it with the new one */
                if (photo && photo.trim().length > 0) await deleteImage(photo, env.SUPABASE_RETURN_VISITS_FOLDER!);
                photo = await uploadImage(image, env.SUPABASE_RETURN_VISITS_FOLDER!);
            }

            const updateDto = UpdateReturnVisitDto.create({ ...restValues, photo });
            const returnVisit = await returnVisitsService.update(selectedReturnVisit.id, user.id, updateDto);

            if (user.pioner === pioners.NINGUNO) await loadLastReturnVisit();

            updateReturnVisitActionState(returnVisit);
            if (selectedReturnVisit.id === returnVisit.id) setSelectedReturnVisit(returnVisit);

            toasterAdapter.showToast(returnVisitsMessages.UPDATED_SUCCESS);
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
        hasMoreReturnVisits,
        isLastReturnVisitLoading,
        isReturnVisitsExporting,
        isReturnVisitsLoading,
        lastReturnVisit,
        refreshReturnVisits,
        returnVisitFilter,
        returnVisits,
        returnVisitsPagination,
        selectedReturnVisit,

        // Actions
        clearReturnVisits,
        removeReturnVisits,
        setRefreshReturnVisits,
        setReturnVisitFilter,
        setReturnVisitsPagination,
        setSelectedReturnVisit,

        // Functions
        clearSelectedReturnVisit,
        completeReturnVisit,
        deleteReturnVisit,
        exportReturnVisits,
        loadLastReturnVisit,
        loadReturnVisits,
        saveReturnVisit,
        updateReturnVisit
    }
}

export default useReturnVisits;