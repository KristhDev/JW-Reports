import { PersistStorage, StorageValue } from 'zustand/middleware';

import { storageAdapter } from '@config/di';
import { storageKeys } from '@application/constants';
import { courseStates } from '@domain/constants';

/*
 * Slices persisted by the previous redux-persist implementation, mapped to
 * their legacy storage keys. The root key (`jwreports-store`) stored the whole
 * state minus a blacklist, which in practice was only `auth` nested under it.
 */
const LEGACY_SLICE_KEYS: Record<string, string> = {
    courses: storageKeys.STORE_COURSES,
    lessons: storageKeys.STORE_LESSONS,
    permissions: storageKeys.STORE_PERMISSIONS,
    preaching: storageKeys.STORE_PREACHING,
    revisits: storageKeys.STORE_RETURN_VISITS,
    ui: storageKeys.STORE_UI,
}

/*
 * Slice keys used by nested state shapes (legacy redux-persist root state and
 * the intermediate nested zustand format). When present as objects they are
 * flattened into the top-level state.
 */
const SLICE_KEYS = [ 'auth', 'courses', 'lessons', 'permissions', 'preaching', 'revisits', 'status', 'ui' ];
const ARRAY_SLICE_KEYS = [ 'courses', 'lessons', 'preaching', 'revisits' ];

const isPlainObject = (value: any): value is Record<string, any> =>
    value != null && typeof value === 'object' && !Array.isArray(value);

/*
 * Converts a nested `{ auth: {...}, courses: {...} }` state into the flat
 * zustand shape. Already-flat states pass through untouched.
 */
const flattenState = (raw: Record<string, any>): Record<string, any> => {
    const flat: Record<string, any> = { ...raw };

    SLICE_KEYS.forEach(key => {
        const value = raw[key];
        if (!isPlainObject(value)) return;

        const isNested = ARRAY_SLICE_KEYS.includes(key)
            ? true
            : key === 'permissions'
                ? ('isPermissionsRequested' in value || 'permissions' in value)
                : true;

        if (!isNested) return;

        Object.assign(flat, value);
        delete flat[key];
    });

    return flat;
};

/*
 * Migration of persisted courses from the legacy `suspended`/`finished`
 * boolean pair to the single `state` field.
 */
const migrateCourseState = (course: any): any => {
    if (!isPlainObject(course) || course.state !== undefined) return course;

    const { suspended, finished, ...rest } = course;
    return {
        ...rest,
        state: finished ? courseStates.FINISHED : suspended ? courseStates.SUSPENDED : courseStates.ACTIVE
    };
}

const readJson = (key: string): any => {
    const raw = storageAdapter.getItem(key);
    if (!raw) return null;

    try {
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
};

/**
 * Custom persistence storage for the combined zustand store.
 *
 * Reads the persisted state written under `name` (`jwreports-store`). When
 * nested slice data is found (legacy redux-persist root state or the previous
 * nested zustand format) it is flattened to the current flat shape. Legacy
 * per-slice redux-persist keys are then overlaid so previously stored data is
 * preserved.
 */
export const storePersistor: PersistStorage<any> = {

    getItem: (name: string): StorageValue<any> | null => {
        const root = readJson(name);
        const state: Record<string, any> = {};

        if (isPlainObject(root?.state)) {
            Object.assign(state, flattenState(root.state));

            /* `status` was never persisted by redux-persist; drop it if a
             * legacy root state carried it. */
            if (isPlainObject(root.state.status)) {
                delete state.code;
                delete state.message;
            }
        }

        Object.values(LEGACY_SLICE_KEYS).forEach(key => {
            const persistedSlice = readJson(key)?.state;
            if (isPlainObject(persistedSlice)) {
                Object.assign(state, flattenState(persistedSlice));
            }
        });

        /* Rename of the revisits slice to return-visits: map the legacy
         * persisted keys onto the new state fields. */
        if (state.revisits !== undefined && state.returnVisits === undefined) {
            state.returnVisits = state.revisits;
        }
        delete state.revisits;
        if (state.lastRevisit !== undefined && state.lastReturnVisit === undefined) {
            state.lastReturnVisit = state.lastRevisit;
        }
        delete state.lastRevisit;

        /* Courses persisted before the `state` field: derive it from the
         * legacy `suspended`/`finished` booleans. */
        if (Array.isArray(state.courses)) {
            state.courses = state.courses.map(migrateCourseState);
        }
        if (isPlainObject(state.selectedCourse)) {
            state.selectedCourse = migrateCourseState(state.selectedCourse);
        }
        if (isPlainObject(state.lastLesson?.course)) {
            state.lastLesson.course = migrateCourseState(state.lastLesson.course);
        }

        return Object.keys(state).length > 0 ? { state, version: 0 } : null;
    },

    setItem: (name: string, value: StorageValue<any>): void => {
        storageAdapter.setItem(name, JSON.stringify(value));
    },

    removeItem: (name: string): void => {
        storageAdapter.removeItem(name);
    }
}
