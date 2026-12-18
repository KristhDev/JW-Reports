import { ReactNode, FC } from 'react';
import { useWindowDimensions, ActivityIndicator } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Interfaces */
import { ListFooterComponentProps } from './interfaces';

const UniActivityIndicator = withUnistyles(ActivityIndicator);

/**
 * This component is responsible for displaying a loader when a certain
 * condition provided by the parent is met.
 *
 * @param {ListFooterComponentProps} props - This is the props for functionality of the component
 * @return {ReactNode} Return jsx element to render a loader in footer
 */
export const ListFooterComponent: FC<ListFooterComponentProps> = ({ marginTopPlus, showLoader }): ReactNode => {
    const { height } = useWindowDimensions();

    if (!showLoader) return (<></>);

    return (
        <UniActivityIndicator
            style={{ marginTop: height * ((marginTopPlus) ? 0.22 : 0.10)  }}
            testID="loader"
            uniProps={ (theme) => ({
                color: theme.colors.button,
                size: theme.fontSizes.xxl
            }) }
        />
    );
}