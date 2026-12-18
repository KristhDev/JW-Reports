import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

/* Constants */
import { storageKeys } from '@application/constants/utils';

/* Persistor */
import { storePersistor } from './persistor';

/* Slices */
import { createAuthSlice, AuthSlice } from './auth';
import { createCoursesSlice, CoursesSlice } from './courses';
import { createLessonsSlice, LessonsSlice } from './lessons';
import { createPermissionsSlice, PermissionsSlice } from './permissions';
import { createPreachingSlice, PreachingSlice } from './preaching';
import { createRevisitsSlice, RevisitsSlice } from './revisits';
import { createStatusSlice, StatusSlice } from './status';
import { createUISlice, UISlice } from './ui';

export type AppStore = AuthSlice
    & CoursesSlice
    & LessonsSlice
    & PermissionsSlice
    & PreachingSlice
    & RevisitsSlice
    & StatusSlice
    & UISlice;

/* State persisted to storage, mirroring the previous redux-persist whitelists. */
type PersistedAppState = Pick<
    AppStore,
    | 'user'
    | 'isAuthenticated'
    | 'isAuthLoading'
    | 'token'
    | 'courses'
    | 'lessons'
    | 'lastLesson'
    | 'isPermissionsRequested'
    | 'preachings'
    | 'revisits'
    | 'lastRevisit'
    | 'userInterface'
>;

export const useStore = create<AppStore>()(
    persist(
        immer((...args) => ({
            ...createAuthSlice(...args),
            ...createCoursesSlice(...args),
            ...createLessonsSlice(...args),
            ...createPermissionsSlice(...args),
            ...createPreachingSlice(...args),
            ...createRevisitsSlice(...args),
            ...createStatusSlice(...args),
            ...createUISlice(...args)
        })),
        {
            name: storageKeys.STORE,
            version: 0,
            storage: storePersistor,
            partialize: (state): PersistedAppState => ({
                user: state.user,
                isAuthenticated: state.isAuthenticated,
                isAuthLoading: state.isAuthLoading,
                token: state.token,
                courses: state.courses,
                lessons: state.lessons,
                lastLesson: state.lastLesson,
                isPermissionsRequested: state.isPermissionsRequested,
                preachings: state.preachings,
                revisits: state.revisits,
                lastRevisit: state.lastRevisit,
                userInterface: state.userInterface
            }),
            merge: (persistedState, currentState) => ({
                ...currentState,
                ...(persistedState as Partial<AppStore>)
            })
        }
    )
);
