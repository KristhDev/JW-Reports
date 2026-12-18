import 'react-native-url-polyfill/auto';
import 'expo-sqlite/localStorage/install';

import { AppState } from 'react-native';
import { createClient } from '@supabase/supabase-js';

/* Config */
import { env } from './env';

/* Constants */
import { storageKeys } from '@application/constants/utils/adapters.util';

/* Creating a client that will be used to connect to the database. */
export const supabase = createClient(
    env.SUPABASE_URL!,
    env.SUPABASE_APY_KEY!,
    {
        auth: {
            autoRefreshToken: true,
            detectSessionInUrl: false,
            persistSession: true,
            storage: localStorage,
            storageKey: storageKeys.AUTH
        }
    }
);

AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
})