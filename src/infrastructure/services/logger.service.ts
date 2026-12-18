/* Config */
import { env } from '@config/env';

/* Contracts */
import { LoggerServiceContract } from '@domain/contracts/services';

/* Version */
import { version as appVersion } from '@package';

type SentryModule = typeof import('@sentry/react-native');

// Lazy require: keeps the Sentry SDK out of the Node SSR bundle evaluated
// during `expo export:embed` (EAS Build).
const getSentry = (): SentryModule =>
    require('@sentry/react-native') as SentryModule;

export class LoggerService implements LoggerServiceContract {
    /**
     * Initializes the logging service with Sentry.
     *
     * @returns {void} - This function does not return anything
     */
    public init(): void {
        getSentry().init({
            dsn: env.SENTRY_DSN,
            enableLogs: true,
            integrations: [
                getSentry().mobileReplayIntegration,
                getSentry().feedbackIntegration
            ],
            profilesSampleRate: 1.0,
            release: `${ env.SENTRY_PROJECT }@${ appVersion }`,
            replaysOnErrorSampleRate: 1.0,
            replaysSessionSampleRate: 0.1,
            sendDefaultPii: true,
            tracesSampleRate: 1.0,
        });
    }

    /**
     * Logs an informational message using Sentry.
     *
     * @param {string} message - The message to log
     * @returns {void} - This function does not return anything
     */
    public info(message: string): void {
        getSentry().logger.info(message);
    }

    /**
     * Logs an error message using Sentry.
     *
     * @param {any} error - The error to log
     * @returns {void} - This function does not return anything
     */
    public error(error: any): void {
        const Sentry = getSentry();

        if (error instanceof Error) Sentry.captureException(error);
        else {
            Sentry.captureMessage(
                typeof error === 'string' ? error : JSON.stringify(error),
                'error'
            );
        }
    }
}
