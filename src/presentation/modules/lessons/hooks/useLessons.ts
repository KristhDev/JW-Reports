/* Config */
import { coursesService, lessonsService, messagesService, toasterAdapter } from '@config/di';

/* Constants */
import { pioners } from '@domain/constants';

/* Stores */
import { INIT_LESSON, useStore } from '@application/stores';

/* DTOs */
import { CreateLessonDto, FinishOrStartLessonDto, UpdateLessonDto } from '@domain/dtos';

/* Types */
import type { LessonFormValues } from '@domain/types';

/* Hooks */
import { useAuth } from '@auth/hooks';
import { useNetwork } from '@shared/hooks';

/* Interfaces */
import { SaveOrUpdateLessonOptions } from '../interfaces';
import { UtilFunctions } from '@shared/interfaces';
import { LoadResourcesOptions } from '@ui/interfaces';

/**
 * Hook to management lessons of store with state and actions
 */
const useLessons = () => {
    const authMessages = messagesService.authMessages;
    const coursesMessages = messagesService.coursesMessages;
    const lessonsMessages = messagesService.lessonsMessages;

    const { hasWifiConnection } = useNetwork();

    const hasMoreLessons = useStore((state) => state.hasMoreLessons);
    const isLastLessonLoading = useStore((state) => state.isLastLessonLoading);
    const isLessonsLoading = useStore((state) => state.isLessonsLoading);
    const lastLesson = useStore((state) => state.lastLesson);
    const lessons = useStore((state) => state.lessons);
    const lessonsPagination = useStore((state) => state.lessonsPagination);
    const refreshLessons = useStore((state) => state.refreshLessons);
    const selectedLesson = useStore((state) => state.selectedLesson);
    const user = useStore((state) => state.user);
    const selectedCourse = useStore((state) => state.selectedCourse);

    const { checkIsAuthenticated: isAuthenticated } = useAuth();

    const addLesson = useStore((state) => state.addLesson);
    const addLessons = useStore((state) => state.addLessons);
    const setLastLessonInCourse = useStore((state) => state.setLastLessonInCourse);
    const setLastLessonInSelectedCourse = useStore((state) => state.setLastLessonInSelectedCourse);
    const clearLessons = useStore((state) => state.clearLessons);
    const removeLesson = useStore((state) => state.removeLesson);
    const removeLessons = useStore((state) => state.removeLessons);
    const replaceLastLessonInCourse = useStore((state) => state.replaceLastLessonInCourse);
    const setHasMoreLessons = useStore((state) => state.setHasMoreLessons);
    const setIsLastLessonLoading = useStore((state) => state.setIsLastLessonLoading);
    const setIsLessonsLoading = useStore((state) => state.setIsLessonsLoading);
    const setLastLesson = useStore((state) => state.setLastLesson);
    const setLessons = useStore((state) => state.setLessons);
    const setLessonsPagination = useStore((state) => state.setLessonsPagination);
    const setSelectedLesson = useStore((state) => state.setSelectedLesson);
    const updateLastLessonInCourse = useStore((state) => state.updateLastLessonInCourse);
    const updateLessonActionState = useStore((state) => state.updateLesson);

    /**
     * Checks if the user can alterate a lesson. If the lesson is not selected or
     * the user is not authorized to alterate the lesson, it sets the status with
     * a corresponding error message and returns false.
     *
     * @param {string} unSelectedMsg - The error message to display if the lesson
     * is not selected
     * @param {Function} onError - A callback to execute if an error occurs
     * @return {boolean} True if the user can alterate the lesson, false otherwise
     */
    const canAlterateLesson = (unSelectedMsg: string, onError?: () => void): boolean => {
        if (selectedLesson.id === '') {
            onError && onError();
            toasterAdapter.showToast(unSelectedMsg);

            return false;
        }

        if (selectedCourse.userId !== user.id) {
            onError && onError();
            toasterAdapter.showToast(authMessages.UNAUTHORIZED);

            return false;
        }

        return true;
    }

    /**
     * Checks if the selected course is either suspended or finished. If so, it sets the status
     * with a corresponding error message and executes the optional error callback.
     *
     * @param {Function} onError - A callback to execute if the course is suspended or finished.
     * @return {boolean} Returns true if the course is suspended or finished, false otherwise.
     */
    const isSelectedCourseSuspendedOrFinished = (onError?: () => void): boolean => {
        if (selectedCourse.suspended || selectedCourse.finished) {
            onError && onError();
            toasterAdapter.showToast(lessonsMessages.SUSPENDED_OR_FINISHED);

            return true;
        }

        return false;
    }

    /**
     * Checks if the selected course is empty. If the selected course ID is an empty string,
     * it sets the status with an error message and executes the optional error callback.
     *
     * @param {Function} onError - A callback to execute if the course is empty.
     * @return {boolean} Returns true if the selected course is empty, false otherwise.
     */
    const isSelectedCourseEmpty = (onError?: () => void): boolean => {
        if (selectedCourse.id === '') {
            onError && onError();
            toasterAdapter.showToast(coursesMessages.UNSELECTED);

            return true;
        }

        return false;
    }

    /**
     * Clears the selected lesson to the initial state with the `nextLesson` date set to the current date.
     *
     * @return {void} This function does not return anything.
     */
    const clearSelectedLesson = (): void => {
        setSelectedLesson({
            ...INIT_LESSON,
            nextLesson: new Date().toString()
        });
    }

    /**
     * Deletes the selected lesson and updates the state accordingly.
     *
     * @param {UtilFunctions} utils - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const deleteLesson = async (utils: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onError);
        if (!isAuth) return;

        const canAlterate = canAlterateLesson(lessonsMessages.UNSELECTED_DELETE, utils?.onError);
        if (!canAlterate) return;

        try {
            await lessonsService.delete(selectedLesson.id);

            if (user.pioner === pioners.NINGUNO && selectedLesson.id === lastLesson.id) {
                await loadLastLesson();
            }

            removeLesson(selectedLesson.id);
            replaceLastLessonInCourse(selectedLesson.id, lessons[0]);

            clearSelectedLesson();
            toasterAdapter.showToast(lessonsMessages.DELETED_SUCCESS);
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
     * This function is to finish or start a lesson again.
     *
     * @param {Date} nextLesson - This is date of next lesson
     * @param {UtilFunctions} [utils] - Optional callbacks: `onSuccess` on success,
     * `onError` on failure and `onFinish` when the process finishes.
     * @return {Promise<void>} This function does not return anything.
     */
    const finishOrStartLesson = async (nextLesson: Date, utils?: UtilFunctions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated(utils?.onFinish);
        if (!isAuth) return;

        const canAlterate = canAlterateLesson(lessonsMessages.UNSELECTED, utils?.onFinish);
        if (!canAlterate) return;

        const courseSelectedSuspendedOrFinished = isSelectedCourseSuspendedOrFinished(utils?.onFinish);
        if (courseSelectedSuspendedOrFinished) return;

        try {
            const finishOrStartDto = FinishOrStartLessonDto.create({ done: !selectedLesson.done, nextLesson });
            const lesson = await lessonsService.finishOrStart(selectedLesson.id, selectedCourse.id, finishOrStartDto);

            updateLessonActionState(lesson);
            updateLastLessonInCourse(lesson);

            if (selectedCourse.id === lesson.courseId) setLastLessonInSelectedCourse(lesson);
            if (user.pioner === pioners.NINGUNO) await loadLastLesson();

            const message = (lesson.done) ? lessonsMessages.FINISHED_SUCCESS : lessonsMessages.REPROGRAMMED_SUCCESS;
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
     * Loads the last lesson asynchronously.
     *
     * @return {Promise<void>} Promise that resolves when the last lesson is loaded.
     */
    const loadLastLesson = async (): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        setIsLastLessonLoading(true);

        try {
            const courseIds = await coursesService.getCourseIdsByUserId(user.id);
            const lastLesson = await lessonsService.getLastLessonByCoursesId(courseIds);

            setLastLesson(lastLesson);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsLastLessonLoading(false);
        }
    }

    /**
     * This function is to load the lessons using the options that are passed by parameter, you can
     * load them for pagination or not.
     *
     * @param {LoadResourcesOptions} { loadMore: boolean, refresh: boolean, search: string } - They are the options that are used to load the lessons:
     * - loadMore: This flag is used to add or set the lessons that are requested, default is `false`
     * - refresh: This flag is to reset the pagination of the lessons, default is `false`
     * - search: This is a search text to search lessons, default is empty `string`
     * @return {Promise<void>} This function does not return anything.
     */
    const loadLessons = async ({ loadMore = false, refresh = false, search = '' }: LoadResourcesOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        const isCourseEmpty = isSelectedCourseEmpty();
        if (isCourseEmpty) return;

        setIsLessonsLoading(true);

        try {
            const lessons = await lessonsService.paginateByCourseId(selectedCourse.id, {
                search,
                pagination: {
                    from: (refresh) ? 0 : lessonsPagination.from,
                    to: (refresh) ? 9 : lessonsPagination.to
                }
            });

            if (lessons.length >= 10) {
                setLessonsPagination({
                    from: (refresh) ? 10 : lessonsPagination.from + 10,
                    to: (refresh) ? 19 : lessonsPagination.to + 10
                });
            }

            setHasMoreLessons(lessons.length >= 10);

            if (loadMore) addLessons(lessons);
            else setLessons(lessons);
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            setIsLessonsLoading(false);
        }
    }

    /**
     * This function saves a lesson to the database and then navigates to the LessonsScreen.
     *
     * @param {SaveOrUpdateLessonOptions} options - Options object with `values` (lesson form values)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const saveLesson = async ({ values, utils }: SaveOrUpdateLessonOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        try {
            const createDto = CreateLessonDto.create({ ...values, courseId: selectedCourse.id });
            const lesson = await lessonsService.create(createDto);

            setLastLessonInCourse(selectedCourse.id, lesson);
            if (user.pioner === pioners.NINGUNO) await loadLastLesson();
            if (selectedCourse.id === lesson.courseId) setLastLessonInSelectedCourse(lesson);

            if (lessons.length > 0) addLesson(lesson);

            toasterAdapter.showToast(lessonsMessages.ADDED_SUCCESS);
            utils?.onSuccess?.()
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish?.()
        }
    }

    /**
     * It updates a lesson in the database and then updates the state with the updated lesson.
     *
     * @param {SaveOrUpdateLessonOptions} options - Options object with `values` (lesson form values)
     * and `utils` (optional callbacks).
     * @return {Promise<void>} This function does not return anything.
     */
    const updateLesson = async ({ values, utils }: SaveOrUpdateLessonOptions): Promise<void> => {
        const wifiConnectionAvailable = hasWifiConnection();
        if (!wifiConnectionAvailable) return;

        const isAuth = isAuthenticated();
        if (!isAuth) return;

        const canAlterate = canAlterateLesson(lessonsMessages.UNSELECTED_UPDATE);
        if (!canAlterate) return;

        try {
            const updateDto = UpdateLessonDto.create(values);
            const lesson = await lessonsService.update(selectedLesson.id, selectedCourse.id, updateDto);

            updateLessonActionState(lesson);
            updateLastLessonInCourse(lesson);

            if (lesson.id === selectedLesson.id) setSelectedLesson(lesson);
            if (lesson.id === lastLesson.id) setLastLesson({ ...lesson, course: lastLesson.course });
            if (lesson.courseId === selectedCourse.id) setLastLessonInSelectedCourse(lesson);

            toasterAdapter.showToast(lessonsMessages.UPDATED_SUCCESS);
            utils?.onSuccess?.();
        }
        catch (error) {
            toasterAdapter.showError(error);
        }
        finally {
            utils?.onFinish?.()
        }
    }

    return {
        // State
        hasMoreLessons,
        isLastLessonLoading,
        isLessonsLoading,
        lastLesson,
        lessons,
        lessonsPagination,
        refreshLessons,
        selectedLesson,

        // Actions
        clearLessons,
        removeLessons,
        setLessonsPagination,
        setSelectedLesson,

        // Functions
        clearSelectedLesson,
        deleteLesson,
        finishOrStartLesson,
        loadLastLesson,
        loadLessons,
        saveLesson,
        updateLesson,
    }
}

export default useLessons;