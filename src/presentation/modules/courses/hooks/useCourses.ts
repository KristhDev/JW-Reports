/* Config */
import {
    externalStorageAdapter,
    pdfAdapter,
    coursesService,
    lessonsService,
    messagesService,
    pdfCoursesTemplateService,
    toasterAdapter
} from '@config/di';

/* Constants */
import { pioners } from '@domain/constants';

/* Stores */
import { INIT_COURSE, useStore } from '@application/stores';

/* DTOs */
import { ActiveOrSuspendCourseDto, CreateCourseDto, FinishOrStartCourseDto, UpdateCourseDto } from '@domain/dtos';

/* Types */
import type { CourseFormValues } from '@domain/types';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { useLessons } from '@lessons/hooks';
import { useNetwork } from '@shared/hooks';
import { useTranslation } from '@ui/hooks';

/* Interfaces */
import { loadCoursesOptions, SaveOrUpdateCourseOptions } from '../interfaces';
import { UtilFunctions } from '@shared/interfaces';

/**
 * Hook to management courses of store with state and actions
 */
const useCourses = () => {
    const coursesMessages = messagesService.coursesMessages;

    const { hasWifiConnection } = useNetwork();

    const courseFilter = useStore((state) => state.courseFilter);
    const courses = useStore((state) => state.courses);
    const coursesPagination = useStore((state) => state.coursesPagination);
    const hasMoreCourses = useStore((state) => state.hasMoreCourses);
    const isCoursesExporting = useStore((state) => state.isCoursesExporting);
    const isCoursesLoading = useStore((state) => state.isCoursesLoading);
    const refreshCourses = useStore((state) => state.refreshCourses);
    const selectedCourse = useStore((state) => state.selectedCourse);
    const user = useStore((state) => state.user);
    const lastLesson = useStore((state) => state.lastLesson);

    const { checkIsAuthenticated: isAuthenticated } = useAuth();
    const { loadLastLesson } = useLessons();
    const { translate } = useTranslation();

    const addCourse = useStore((state) => state.addCourse);
    const addCourses = useStore((state) => state.addCourses);
    const clearCourses = useStore((state) => state.clearCourses);
    const removeCourse = useStore((state) => state.removeCourse);
    const removeCourses = useStore((state) => state.removeCourses);
    const setCourseFilter = useStore((state) => state.setCourseFilter);
    const setCourses = useStore((state) => state.setCourses);
    const setCoursesPagination = useStore((state) => state.setCoursesPagination);
    const setHasMoreCourses = useStore((state) => state.setHasMoreCourses);
    const setIsCoursesExporting = useStore((state) => state.setIsCoursesExporting);
    const setIsCoursesLoading = useStore((state) => state.setIsCoursesLoading);
    const setLastLesson = useStore((state) => state.setLastLesson);
    const setRefreshCourses = useStore((state) => state.setRefreshCourses);
    const setSelectedCourse = useStore((state) => state.setSelectedCourse);
    const updateCourseActionState = useStore((state) => state.updateCourse);

    const instPioner = (user.pioner === pioners.NINGUNO);

    /**
     * Check if the course can be updated or not.
     * It will check if the selected course is empty or finished.
     * If the course is empty or finished, it will return false and
     * set the status with the appropiate message.
     * If the course can be updated, it will return true.
     *
     * @param {string} unSelectedMsg - The message to be displayed if the course is not selected.
     * @param {() => void} [onError] - The function to be called when the course can not be updated.
     * @returns {boolean} - If the course can be updated or not.
     */
    const canAlterateCourse = (unSelectedMsg: string, onError?: () => void): boolean => {
        /* Should not update if selectedCourse.id is an empty string */
        if (selectedCourse.id === '') {
            onError && onError();
            toasterAdapter.showToast(unSelectedMsg);

            return false;
        }

        /* If the selectedCourse is finished it should not be updated */
        if (selectedCourse.finished) {
            onError && onError();
            toasterAdapter.showToast(coursesMessages.FINISHED);

            return false;
        }

        return true;
    }

    /**
     * Check if the selected course can be suspended or not.
     * It will check if the selected course is empty or suspended.
     * If the course is empty or suspended, it will return true and
     * set the status with the appropiate message.
     * If the course can not be suspended, it will return false.
     *
     * @param {string} unSelectedMsg - The message to be displayed if the course is not selected.
     * @param {string} suspendMsg - The message to be displayed if the course is suspended.
     * @param {() => void} [onError] - The function to be called when the course can not be suspended.
     * @returns {boolean} - If the course can be suspended or not.
     */
    const isSelectedCourseSuspended = (unSelectedMsg: string, suspendMsg: string, onError?: () => void): boolean => {
        if (selectedCourse.id === '') {
            onError && onError();
            toasterAdapter.showToast(unSelectedMsg);

            return true;
        }

        if (selectedCourse.suspended) {
            onError && onError();
            toasterAdapter.showToast(suspendMsg);

            return true;
        }

        return false;
    }

    /**
     * This function is responsible for activating or suspending a course.
     *
     * @param {UtilFunctions} [utils] - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const activeOrSuspendCourse = async (utils?: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        const canAlterate = canAlterateCourse(coursesMessages.UNSELECTED, utils?.onFinish);
        if (!canAlterate) return;

        try {
            const activeOrSuspendDto = ActiveOrSuspendCourseDto.create(!selectedCourse.suspended);
            const course = await coursesService.activeOrSuspend(selectedCourse.id, user.id, activeOrSuspendDto);

            const message = (course.suspended) ? coursesMessages.SUSPENDED_SUCCESS : coursesMessages.RENEW_SUCCESS;
            updateCourseActionState(course);

            if (instPioner && lastLesson.courseId === selectedCourse.id) setLastLesson({ ...lastLesson, course });

            toasterAdapter.showToast(message);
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

    const clearSelectedCourse = (): void => {
        setSelectedCourse({ ...INIT_COURSE });
    }

    /**
     * It deletes a course and all its lessons from the database.
     *
     * @param {UtilFunctions} utils - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const deleteCourse = async (utils: UtilFunctions): Promise<void> => {
        const wifi = hasWifiConnection();
        if (!wifi) return;

        const isAuth = isAuthenticated(utils?.onError);
        if (!isAuth) return;

        const canAlterate = canAlterateCourse(coursesMessages.UNSELECTED_DELETE, utils?.onError);
        if (!canAlterate) return;

        try {
            await lessonsService.deleteLessonsByCourseId(selectedCourse.id);
            await coursesService.delete(selectedCourse.id, user.id);

            if (instPioner && lastLesson.courseId === selectedCourse.id) {
                await loadLastLesson();
            }

            removeCourse(selectedCourse.id);
            clearSelectedCourse();

            toasterAdapter.showToast(coursesMessages.DELETED_SUCCESS);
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
     * This function exports all the courses of the current user to a PDF file that is saved in the device's downloads folder.
     * The file name is in the form "Cursos_de_<name>_<surname>.pdf".
     *
     * @param {boolean} showStatusMessage - Whether to show a status message when the export is finished.
     * @return {Promise<void>} This function does not return anything.
     */
    const exportCourses = async (showStatusMessage: boolean = true): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsCoursesExporting(true);

        try {
            const allCourses = await coursesService.getAllByUserId(user.id);

            const coursesTemplate = pdfCoursesTemplateService.generate({
                courses: allCourses,
                fullName: `${ user.name } ${ user.surname }`,
            });

            const fileName = translate('pdf.fileNames.courses', { name: `${ user.name }_${ user.surname }` });
            const pdfPath = await pdfAdapter.writeFromHTML({ fileName, html: coursesTemplate, width: 480 });

            await externalStorageAdapter.moveFileOfInternalExtorage({
                filePath: pdfPath,
                mimeType: 'application/pdf'
            });

            if (showStatusMessage) toasterAdapter.showToast(coursesMessages.EXPORTED_SUCCESS, { toastStyle: { bottom: 8 } });
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsCoursesExporting(false);
        }
    }

    /**
     * This function is to finish or start a course again.
     *
     * @param {UtilFunctions} [utils] - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const finishOrStartCourse = async (utils?: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        const courseSuspended = isSelectedCourseSuspended(
            coursesMessages.UNSELECTED,
            coursesMessages.UNSUSPENDED_FINISH_OR_START,
            utils?.onFinish
        );

        if (courseSuspended) return;

        try {
            const finishOrStartDto = FinishOrStartCourseDto.create(!selectedCourse.finished);
            const course = await coursesService.finishOrStart(selectedCourse.id, user.id, finishOrStartDto);

            const message = (course.finished) ? coursesMessages.FINISHED_SUCCESS : coursesMessages.RESTARTED_SUCCESS;
            updateCourseActionState(course);

            if (instPioner && lastLesson.courseId === selectedCourse.id) setLastLesson({ ...lastLesson, course });

            toasterAdapter.showToast(message);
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
     * This function is to load the courses using the options that are passed by parameter, you can
     * load them for pagination or not.
     *
     * @param {loadCoursesOptions} { filter: CourseFilter, loadMore: boolean, refresh: boolean, search: string } - They are the options that are used to load the courses:
     * - filter: It is the filter of the courses to show them are: `all`, `active`, `suspended`, `finished`
     * - loadMore: This flag is used to add or set the courses that are requested, default is `false`
     * - refresh: This flag is to reset the pagination of the courses, default is `false`
     * - search: This is a search text to search courses, default is empty `string`
     * @return {Promise<void>} This function does not return anything.
     */
    const loadCourses = async ({ filter, loadMore = false, refresh = false, search = '' }: loadCoursesOptions): Promise<void> => {
        setCourseFilter(filter);

        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsCoursesLoading(true);

        try {
            const courses = await coursesService.paginateByUserId(user.id, {
                filter,
                search,
                pagination: {
                    from: (refresh) ? 0 : coursesPagination.from,
                    to: (refresh) ? 9 : coursesPagination.to
                }
            });

            if (courses.length >= 10) {
                setCoursesPagination({
                    from: (refresh) ? 10 : coursesPagination.from + 10,
                    to: (refresh) ? 19 : coursesPagination.to + 10
                });
            }

            setHasMoreCourses(courses.length >= 10);

            if (loadMore) addCourses(courses);
            else setCourses(courses);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsCoursesLoading(false);
        }
    }

    /**
     * This function saves a course to the database.
     *
     * @param {SaveOrUpdateCourseOptions} options - Options object with `values` (course form values)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const saveCourse = async ({ values, utils }: SaveOrUpdateCourseOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        try {
            const createDto = CreateCourseDto.create({ ...values, userId: user.id });
            const course = await coursesService.create(createDto);

            addCourse(course);

            utils?.onSuccess && utils.onSuccess();
            toasterAdapter.showToast(coursesMessages.ADDED_SUCCESS);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish && utils.onFinish();
        }
    }

    /**
     * This function updates a course in the database and then updates the state with the updated
     * course.
     *
     * @param {SaveOrUpdateCourseOptions} options - Options object with `values` (course form values)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const updateCourse = async ({ values, utils }: SaveOrUpdateCourseOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        if (selectedCourse.id === '') {
            toasterAdapter.showToast(coursesMessages.UNSELECTED_UPDATE);
            return;
        }

        try {
            const updateDto = UpdateCourseDto.create(values);
            const course = await coursesService.update(selectedCourse.id, user.id, updateDto);

            updateCourseActionState(course);
            if (course.id === selectedCourse.id) setSelectedCourse(course);

            const instPioner = (user.pioner === pioners.NINGUNO);

            if (instPioner && lastLesson.courseId === selectedCourse.id) {
                setLastLesson({ ...lastLesson, course });
            }

            utils?.onSuccess?.();
            toasterAdapter.showToast(coursesMessages.UPDATED_SUCCESS);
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
        courseFilter,
        courses,
        coursesPagination,
        hasMoreCourses,
        isCoursesExporting,
        isCoursesLoading,
        refreshCourses,
        selectedCourse,

        // Actions
        clearCourses,
        removeCourses,
        setCoursesPagination,
        setRefreshCourses,
        setSelectedCourse,

        // Functions
        activeOrSuspendCourse,
        clearSelectedCourse,
        deleteCourse,
        exportCourses,
        finishOrStartCourse,
        loadCourses,
        saveCourse,
        updateCourse
    }
}

export default useCourses;