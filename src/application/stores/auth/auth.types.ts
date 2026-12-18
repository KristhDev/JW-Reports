import { UserEntity } from '@domain/entities';

/**
 * Defining the interface of the AuthStoreState object.
 *
 * @property {UserEntity} user - The user of the app
 * @property {string} token - The token of the user
 * @property {boolean} isAuthenticated - Whether the user is authenticated
 * @property {boolean} isAuthLoading - Whether the user is loading
 */
export type AuthStoreState = {
    user: UserEntity;
    token: string;
    isAuthenticated: boolean;
    isAuthLoading: boolean;
}

export type AuthStoreActions = {
    clearAuth: () => void;
    setIsAuthLoading: (isAuthLoading: boolean) => void;
    setToken: (token: string) => void;
    setUser: (user: UserEntity) => void;
    updateUser: (user: UserEntity) => void;
}

export type AuthSlice = AuthStoreState & AuthStoreActions;