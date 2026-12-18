import { ReactNode, FC, PropsWithChildren } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

/* Components */
import { BackButton } from '../BackButton';

/* Interfaces */
import { HeaderProps } from './interfaces';

/* Styles */
import { styles } from './styles';

export const Header: FC<PropsWithChildren<HeaderProps>> = ({
    backButtonColor,
    children,
    onBackButtonPress,
    showBackButton,
    showTitle,
    style,
    title,
    titleStyle,
    subtitle,
    subtitleStyle
}): ReactNode => {
    const router = useRouter();
    const handleGoBack = (): void => {
        if (onBackButtonPress) onBackButtonPress();
        else router.back();
    }

    return (
        <View style={[ styles.container, style ]}>
            <View style={ styles.headerTitleContainer }>
                { (showBackButton) && (
                    <BackButton
                        color={ backButtonColor }
                        onPress={ handleGoBack }
                    />
                ) }

                { (showTitle) && (
                    <View style={ styles.headerTitleTextContainer }>
                        <Text
                            numberOfLines={ 1 }
                            style={[ styles.headerTitle, titleStyle ]}
                        >
                            { title }
                        </Text>

                        { (subtitle) && (
                            <Text
                                style={[ styles.headerSubtitle, subtitleStyle ]}
                                numberOfLines={ 1 }
                            >
                                { subtitle }
                            </Text>
                        ) }
                    </View>
                ) }
            </View>

            <View>
                { children }
            </View>
        </View>
    );
}