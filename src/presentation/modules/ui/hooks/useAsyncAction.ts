import { useTransition } from 'react';

const useAsyncAction = <Args extends any[]>(action: (...args: Args) => Promise<void>) => {
    const [ isLoading, startTransition ] = useTransition();

    /**
     * Executes an async action
     *
     * @param {Args} args - The arguments for the action
     * @returns {void} This function does not return a value
     */
    const executeAsyncAction = (...args: Args): void => {
        startTransition(async () => await action(...args));
    }

    return {
        isLoading,
        executeAsyncAction
    }
}

export default useAsyncAction;