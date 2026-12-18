import { ReactNode } from 'react';
import { Redirect } from 'expo-router';

export default function RootScreen(): ReactNode {
    return <Redirect href="/auth/login" />;
}