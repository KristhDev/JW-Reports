import type { ReactNode } from 'react';

/* Auth */
import { ForgotPassword } from '@auth/screens';

/**
 * This screen is to display the form to request a
 * password reset.
 *
 * @return {ReactNode} The rendered form screen of credentials
 */
export default function ForgotPasswordScreen(): ReactNode {
    return (<ForgotPassword />);
}