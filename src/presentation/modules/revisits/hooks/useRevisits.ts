/* Config */
import { env } from '@config/env';
import { externalStorageAdapter, messagesService, pdfAdapter, revisitsService, pdfRevisitsTemplateService, toasterAdapter } from '@config/di';

/* Constants */
import { pioners } from '@application/constants/utils';

/* Stores */
import { INIT_REVISIT, useStore } from '@application/stores';

/* Dtos */
import { CompleteRevisitDto, CreateRevisitDto, UpdateRevisitDto } from '@domain/dtos';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { useImage, useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { loadRevisitsOptions, SaveRevisitOptions, UpdateRevisitOptions } from '../interfaces';
import { UtilFunctions } from '@shared/interfaces';

/**
 * Hook to management revisits of store with state and actions
 */
const useRevisits = () => {
    const authMessages = messagesService.authMessages;
    const revisitsMessages = messagesService.revisitsMessages;

    const hasMoreRevisits = useStore((state) => state.hasMoreRevisits);
    const isLastRevisitLoading = useStore((state) => state.isLastRevisitLoading);
    const isRevisitsExporting = useStore((state) => state.isRevisitsExporting);
    const isRevisitsLoading = useStore((state) => state.isRevisitsLoading);
    const lastRevisit = useStore((state) => state.lastRevisit);
    const refreshRevisits = useStore((state) => state.refreshRevisits);
    const revisitFilter = useStore((state) => state.revisitFilter);
    const revisits = useStore((state) => state.revisits);
    const revisitsPagination = useStore((state) => state.revisitsPagination);
    const selectedRevisit = useStore((state) => state.selectedRevisit);
    const user = useStore((state) => state.user);

    const { checkIsAuthenticated: isAuthenticated } = useAuth();
    const { uploadImage, deleteImage } = useImage();
    const { hasWifiConnection } = useNetwork();
    const { translate } = useTranslation();

    const addRevisit = useStore((state) => state.addRevisit);
    const addRevisits = useStore((state) => state.addRevisits);
    const clearRevisits = useStore((state) => state.clearRevisits);
    const removeRevisit = useStore((state) => state.removeRevisit);
    const removeRevisits = useStore((state) => state.removeRevisits);
    const setHasMoreRevisits = useStore((state) => state.setHasMoreRevisits);
    const setIsLastRevisitLoading = useStore((state) => state.setIsLastRevisitLoading);
    const setIsRevisitsExporting = useStore((state) => state.setIsRevisitsExporting);
    const setIsRevisitsLoading = useStore((state) => state.setIsRevisitsLoading);
    const setLastRevisit = useStore((state) => state.setLastRevisit);
    const setRefreshRevisits = useStore((state) => state.setRefreshRevisits);
    const setRevisitFilter = useStore((state) => state.setRevisitFilter);
    const setRevisits = useStore((state) => state.setRevisits);
    const setRevisitsPagination = useStore((state) => state.setRevisitsPagination);
    const setSelectedRevisit = useStore((state) => state.setSelectedRevisit);
    const updateRevisitActionState = useStore((state) => state.updateRevisit);

    /**
     * This function checks if the user can alterate a revisit.
     *
     * @param {string} unSelectedMsg - The message to display if the revisit is not selected.
     * @param {Function} onError - The callback that will be executed if the user can't alterate the revisit.
     * @return {boolean} This function returns `true` if the user can alterate the revisit, `false` otherwise.
     */
    const canAlterateRevisit = (unSelectedMsg: string, onError?: () => void): boolean => {
        if (selectedRevisit.id === '') {
            onError && onError();
            toasterAdapter.showToast(unSelectedMsg);

            return false;
        }

        if (selectedRevisit.userId !== user.id) {
            onError && onError();
            toasterAdapter.showToast(authMessages.UNAUTHORIZED);

            return false;
        }

        return true;
    }

    const clearSelectedRevisit = (): void => {
        setSelectedRevisit({
            ...INIT_REVISIT,
            nextVisit: new Date().toString(),
        });
    }

    /**
     * This function is to mark a revisit as complete.
     *
     * @param {Function} onError - This callback executed when the process is failed
     * @return {Promise<string | void>} This function returns a string
     */
    const completeRevisit = async (onError?: () => void): Promise<string> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return '';

        const isAuth = isAuthenticated(onError);
        if (!isAuth) return '';

        const canAlterate = canAlterateRevisit(revisitsMessages.UNSELECTED_COMPLETE, onError);
        if (!canAlterate) return '';

        try {
            const completeDto = CompleteRevisitDto.create(true);
            const revisit = await revisitsService.complete(selectedRevisit.id, user.id, completeDto);

            updateRevisitActionState(revisit);
            setSelectedRevisit(revisit);

            if (user.pioner === pioners.NINGUNO && lastRevisit.id === selectedRevisit.id) setLastRevisit(revisit);

            return revisitsMessages.COMPLETED_SUCCESS;
        }
        catch (error) {
            onError && onError();
            toasterAdapter.showError(error);
            return '';
        }
    }

    /**
     * This function is to delete a revisit.
     *
     * @param {UtilFunctions} utils - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const deleteRevisit = async (utils: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onError);
        if (!isAuth) return;

        const canAlterate = canAlterateRevisit(revisitsMessages.UNSELECTED_DELETE, utils?.onError);
        if (!canAlterate) return;

        try {
            /* If revisit has a photo you have to delete it */
            if (selectedRevisit.photo) await deleteImage(selectedRevisit.photo, env.SUPABASE_REVISITS_FOLDER!);
            await revisitsService.delete(selectedRevisit.id, user.id);

            if (user.pioner === pioners.NINGUNO && lastRevisit.id === selectedRevisit.id) {
                await loadLastRevisit();
            }

            removeRevisit(selectedRevisit.id);

            setSelectedRevisit(INIT_REVISIT);
            toasterAdapter.showToast(revisitsMessages.DELETED_SUCCESS);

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
     * This function exports all the revisits of the user to a PDF file.
     *
     * @param {boolean} showStatusMessage - This is a flag to indicate whether to show the status message or not, default is `true`
     * @return {Promise<void>} This function does not return anything
     */
    const exportRevisits = async (showStatusMessage: boolean = true): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsRevisitsExporting(true);

        try {
            const allRevisits = await revisitsService.getAllByUserId(user.id);

            const revisitsTemplate = await pdfRevisitsTemplateService.generate({
                fullName: `${ user.name } ${ user.surname }`,
                revisits: allRevisits
            });

            const fileName = translate('pdf.fileNames.revisits', { name: `${ user.name }_${ user.surname }` });
            const pdfPath = await pdfAdapter.writeFromHTML({ fileName, html: revisitsTemplate, width: 480 });

            await externalStorageAdapter.moveFileOfInternalExtorage({
                filePath: pdfPath,
                mimeType: 'application/pdf',
            });

            if (showStatusMessage) toasterAdapter.showToast(revisitsMessages.EXPORTED_SUCCESS, { toastStyle: { bottom: 8 } });
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsRevisitsExporting(false);
        }
    }

    /**
     * Loads the last revisit from the database.
     *
     * @return {Promise<void>} - Returns a promise that resolves when the last revisit is loaded.
     */
    const loadLastRevisit = async (): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsLastRevisitLoading(true);

        try {
            const lastRevisit = await revisitsService.getLastByUserId(user.id);
            setLastRevisit(lastRevisit);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsLastRevisitLoading(false);
        }
    }

    /**
     * This function is to load the revisits using the options that are passed by parameter, you can
     * load them for pagination or not.
     *
     * @param {loadRevisitsOptions} { filter: RevisitFilter, loadMore: boolean, refresh: boolean, search: string } - They are the options that are used to load the revisits:
     * - filter: It is the filter of the revisits to show them are: `all`, `unvisited`, `visited`
     * - loadMore: This flag is used to add or set the revisits that are requested, default is `false`
     * - refresh: This flag is to reset the pagination of the revisits, default is `false`
     * - search: This is a search text to search revisits, default is empty `string`
     * @return {Promise<void>} This function does not return anything.
     */
    const loadRevisits = async ({ filter, loadMore = false, refresh = false, search = '' }: loadRevisitsOptions): Promise<void> => {
        setRevisitFilter(filter);

        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsRevisitsLoading(true);

        const options = {
            filter,
            search,
            pagination: {
                from: (refresh) ? 0 : revisitsPagination.from,
                to: (refresh) ? 9 : revisitsPagination.to
            }
        }

        try {
            const revisits = await revisitsService.paginateByUserId(user.id, options);

            if (revisits.length >= 10) {
                setRevisitsPagination({
                    from: (refresh) ? 10 : revisitsPagination.from + 10,
                    to: (refresh) ? 19 : revisitsPagination.to + 10
                });
            }

            setHasMoreRevisits(revisits.length >= 10);

            if (loadMore) addRevisits(revisits);
            else setRevisits(revisits);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsRevisitsLoading(false);
        }
    }

    /**
     * This function is to save a revisit according to the options that are sent to you.
     *
     * @param {SaveRevisitOptions} options - Options object with `values` (revisit form values and image),
     * `successMessage` (message to show on success) and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const saveRevisit = async ({ values, successMessage, utils }: SaveRevisitOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        try {
            let photo = null;

            /* If image is other than undefined, an attempt is made to upload */
            if (!!values.image) photo = await uploadImage(values.image, env.SUPABASE_REVISITS_FOLDER!);
            const createDto = CreateRevisitDto.create({ ...values, userId: user.id, photo });
            const revisit = await revisitsService.create(createDto);

            addRevisit(revisit);
            toasterAdapter.showToast(successMessage);
            utils?.onSuccess?.();

            if (user.pioner === pioners.NINGUNO) await loadLastRevisit();
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish?.();
        }
    }

    /**
     * Updates a revisit with the given values and image.
     *
     * @param {UpdateRevisitOptions} options - Options object with `values` (revisit form values and image)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const updateRevisit = async ({ values, utils }: UpdateRevisitOptions): Promise<void> => {
        const wifi = hasWifiConnection();
        if (!wifi) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        const canAlterate = canAlterateRevisit(revisitsMessages.UNSELECTED_UPDATE);
        if (!canAlterate) return;

        const { image, ...restValues } = values;

        try {
            let photo = selectedRevisit.photo;

            /* If image is other than undefined, an attempt is made to upload */
            if (!!image) {

                /* If revisit has an image you have to delete it to update it with the new one */
                if (photo && photo.trim().length > 0) await deleteImage(photo, env.SUPABASE_REVISITS_FOLDER!);
                photo = await uploadImage(image, env.SUPABASE_REVISITS_FOLDER!);
            }

            const updateDto = UpdateRevisitDto.create({ ...restValues, photo });
            const revisit = await revisitsService.update(selectedRevisit.id, user.id, updateDto);

            if (user.pioner === pioners.NINGUNO) await loadLastRevisit();

            updateRevisitActionState(revisit);
            if (selectedRevisit.id === revisit.id) setSelectedRevisit(revisit);

            toasterAdapter.showToast(revisitsMessages.UPDATED_SUCCESS);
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
        hasMoreRevisits,
        isLastRevisitLoading,
        isRevisitsExporting,
        isRevisitsLoading,
        lastRevisit,
        refreshRevisits,
        revisitFilter,
        revisits,
        revisitsPagination,
        selectedRevisit,

        // Actions
        clearRevisits,
        removeRevisits,
        setRefreshRevisits,
        setRevisitFilter,
        setRevisitsPagination,
        setSelectedRevisit,

        // Functions
        clearSelectedRevisit,
        completeRevisit,
        deleteRevisit,
        exportRevisits,
        loadLastRevisit,
        loadRevisits,
        saveRevisit,
        updateRevisit
    }
}

export default useRevisits;