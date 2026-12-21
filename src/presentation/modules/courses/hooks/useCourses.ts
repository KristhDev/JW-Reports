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
import { courseStates, pioners } from '@domain/constants';

/* Stores */
import { INIT_COURSE, useStore } from '@application/stores';

/* DTOs */
import { CreateCourseDto, UpdateCourseDto, UpdateCourseStateDto } from '@domain/dtos';

/* Types */
import type { CourseState } from '@domain/types';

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
        if (selectedCourse.state === courseStates.FINISHED) {
            onError && onError();
            toasterAdapter.showToast(coursesMessages.FINISHED);

            return false;
        }

        return true;
    }

    const clearSelectedCourse = (): void => setSelectedCourse({ ...INIT_COURSE });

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

            if (instPioner && lastLesson.courseId === selectedCourse.id) await loadLastLesson();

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
            if (instPioner && lastLesson.courseId === selectedCourse.id) setLastLesson({ ...lastLesson, course });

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

    /**
     * This function is responsible for updating the state of the selected course.
     * A course can always go back to `active`; from `active` it can be suspended
     * or finished. Any other transition is rejected with a status message.
     *
     * @param {CourseState} state - The new state to set for the selected course.
     * @param {UtilFunctions} [utils] - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const updateCourseState = async (state: CourseState, utils?: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        if (selectedCourse.id === '') {
            utils?.onFinish?.();
            toasterAdapter.showToast(coursesMessages.UNSELECTED);

            return;
        }

        const canTransit = (selectedCourse.state === courseStates.ACTIVE) || (state === courseStates.ACTIVE);

        if (!canTransit) {
            utils?.onFinish?.();
            toasterAdapter.showToast(
                (state === courseStates.FINISHED)
                    ? coursesMessages.UNSUSPENDED_FINISH_OR_START
                    : coursesMessages.FINISHED
            );

            return;
        }

        try {
            const updateStateDto = UpdateCourseStateDto.create(state);
            const course = await coursesService.updateState(selectedCourse.id, user.id, updateStateDto);

            const message = (course.state === courseStates.SUSPENDED)
                ? coursesMessages.SUSPENDED_SUCCESS
                : (course.state === courseStates.FINISHED)
                    ? coursesMessages.FINISHED_SUCCESS
                    : (selectedCourse.state === courseStates.SUSPENDED)
                        ? coursesMessages.RENEW_SUCCESS
                        : coursesMessages.RESTARTED_SUCCESS;

            updateCourseActionState(course);

            if (course.id === selectedCourse.id) setSelectedCourse(course);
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
        clearSelectedCourse,
        deleteCourse,
        exportCourses,
        loadCourses,
        saveCourse,
        updateCourse,
        updateCourseState
    }
}

export default useCourses;