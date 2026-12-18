import { StateCreator } from 'zustand';

/* Constants */
import { pioners } from '@application/constants/utils/auth.util';

/* Entities */
import { UserEntity } from '@domain/entities';

/* Interfaces */
import { AuthSlice, AuthStoreState } from './auth.types';
import { AppStore } from '../store';

export const INIT_USER: UserEntity = {
    id: '',
    name: '',
    surname: '',
    email: '',
    pioner: pioners.NINGUNO,
    hoursRequirement: 0,
    hoursLDC: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
}

/* Initial state */
export const AUTH_INITIAL_STATE: AuthStoreState = {
    user: INIT_USER,
    isAuthenticated: false,
    isAuthLoading: false,
    token: ''
}

export const createAuthSlice: StateCreator<AppStore, [['zustand/immer', never]], [], AuthSlice> = (set) => ({
    ...AUTH_INITIAL_STATE,

    clearAuth: () => set({
        user: INIT_USER,
        token: '',
        isAuthenticated: false,
        isAuthLoading: false
    }),

    setIsAuthLoading: (isAuthLoading) => set({ isAuthLoading }),

    setToken: (token) => set({ token }),

    setUser: (user) => set({
        user,
        isAuthenticated: true,
        isAuthLoading: false
    }),

    updateUser: (user) => set({
        user,
        isAuthLoading: false
    }),
});
