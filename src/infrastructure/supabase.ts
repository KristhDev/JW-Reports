import 'react-native-url-polyfill/auto';
import 'expo-sqlite/localStorage/install';

import { AppState } from 'react-native';
import { createClient } from '@supabase/supabase-js';

/* Config */
import { env } from '@config/env';

/* Constants */
import { storageKeys } from '@application/constants';

/* Fallback for environments without localStorage (e.g. Expo export SSR bundle). */
const memoryStorage = (() => {
    const store = new Map<string, string>();
    return {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => { store.set(key, value); },
        removeItem: (key: string) => { store.delete(key); }
    };
})();

const authStorage = typeof localStorage === 'undefined' ? memoryStorage : localStorage;

/* Creating a client that will be used to connect to the database. */
export const supabase = createClient(
    env.SUPABASE_URL!,
    env.SUPABASE_APY_KEY!,
    {
        auth: {
            autoRefreshToken: true,
            detectSessionInUrl: false,
            persistSession: true,
            storage: authStorage,
            storageKey: storageKeys.AUTH
        }
    }
);

AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
})