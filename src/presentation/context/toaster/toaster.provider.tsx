import { FC, ReactNode, PropsWithChildren, useMemo } from 'react';
import { useSegments } from 'expo-router';
import { useUnistyles } from 'react-native-unistyles';
import Toast, { ToastConfigParams } from 'react-native-toast-message';

import { Toaster, ToasterProps } from '@ui/components';

import { useAuth } from '@auth/hooks';

const Provider: FC<PropsWithChildren> = ({ children }): ReactNode => {
    const segments = useSegments();
    const { theme, rt } = useUnistyles();

    const { isAuthenticated } = useAuth();

    const inTabs = segments.includes('(tabs)' as never);

    const bottomOffset = useMemo(() => inTabs
        ? theme.margins.xs + rt.insets.bottom + 60
        : theme.margins.xs + rt.insets.bottom,
    [ inTabs ]);

    const toastStyle = useMemo<ToasterProps['style']>(() => ({
        backgroundColor: (isAuthenticated) ? theme.colors.contentHeader : theme.colors.background
    }), [ isAuthenticated, theme.colors ]);

    return (
        <>
            { children }

            <Toast
                autoHide
                bottomOffset={ bottomOffset }
                config={{
                    toast: ({
                        text1 = '',
                        hide,
                        props
                    }: ToastConfigParams<Omit<ToasterProps, 'onClose' | 'message'>>) => (
                        <Toaster
                            cancelAction={ props.cancelAction }
                            confirmAction={ props.confirmAction }
                            message={ text1 }
                            onClose={ hide }
                            style={[ toastStyle, props.style ]}
                            textStyle={[ props.textStyle ]}
                        />
                    )
                }}
                position="bottom"
                visibilityTime={ 3000 }
            />
        </>
    );
}

export default Provider;