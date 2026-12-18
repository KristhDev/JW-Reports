/**
 * Defining the structure of the StatusStoreState object.
 *
 * @property {number} code - The HTTP status code to set.
 * @property {string} message - The message to display to the user.
 */
export type StatusStoreState = {
    code: number;
    message: string;
}

export type StatusStoreActions = {
    clearStatus: () => void;
    setStatus: (code: number, message: string) => void;
}

export type StatusSlice = StatusStoreState & StatusStoreActions;
