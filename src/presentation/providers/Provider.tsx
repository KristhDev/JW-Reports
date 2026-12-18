import { ReactNode, FC, PropsWithChildren, useSyncExternalStore } from 'react'
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { MenuProvider } from 'react-native-popup-menu';

/* Stores */
import { useStore } from '@application/stores';

/* Context */
import { NetworkProvider, ThemeProvider, ToasterProvider } from '@application/context';

/**
 * Waits until the persisted zustand store finishes hydrating before
 * rendering its children, replacing the previous redux PersistGate.
 */
const PersistGate: FC<PropsWithChildren> = ({ children }): ReactNode => {
    const hydrated = useSyncExternalStore(
        useStore.persist.onFinishHydration,
        useStore.persist.hasHydrated,
        () => false
    );

    return hydrated ? <>{ children }</> : null;
}

/**
 * A React functional component that wraps its children with various providers.
 *
 * @param {PropsWithChildren} props - The component props.
 * @param {ReactNode} props.children - The children to be wrapped by the providers.
 * @return {ReactNode} The wrapped children wrapped in the NetworkProvider, MenuProvider, ThemeProvider, and ToasterProvider components.
 */
const Provider: FC<PropsWithChildren> = ({ children }): ReactNode => {
    return (
        <KeyboardProvider>
            <NetworkProvider>
                <ThemeProvider>
                    <MenuProvider>
                        <PersistGate>
                            <ToasterProvider>
                                { children }
                            </ToasterProvider>
                        </PersistGate>
                    </MenuProvider>
                </ThemeProvider>
            </NetworkProvider>
        </KeyboardProvider>
    );
}

export default Provider;
