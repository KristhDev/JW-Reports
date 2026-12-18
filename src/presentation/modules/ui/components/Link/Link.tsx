import { ReactNode, FC } from 'react';
import { Text, TouchableOpacity } from 'react-native';


import { LinkProps } from './interfaces';

import { styles } from './styles';

export const Link: FC<LinkProps> = ({ textStyle, children, ...props }): ReactNode => {
    return (
        <TouchableOpacity
            activeOpacity={ 0.75 }
            testID="link-touchable"
            { ...props }
        >
            <Text style={[ styles.linkText, textStyle ]}>
                { children }
            </Text>
        </TouchableOpacity>
    );
}