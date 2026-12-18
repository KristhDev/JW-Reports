import { ReactNode, FC, PropsWithChildren } from 'react';
import { View, Text, Pressable } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Interfaces */
import { SectionBtnProps } from './interfaces';

/* Styles */
import { styles } from './styles';

const UniPressable = withUnistyles(Pressable);

/**
 * This component is responsible for showing the section button that
 * occupies the entire length of the screen.
 *
 * @param {SectionBtnProps} props
 * @return {ReactNode} Return jsx element to render section with button
 */
export const SectionBtn: FC<PropsWithChildren<SectionBtnProps>> = ({ children, disabled, onPress, subText, text }): ReactNode => {
    return (
        <UniPressable
            disabled={ disabled }
            onPress={ onPress }
            style={ styles.pressable }
            testID="section-btn-pressable"
            uniProps={ (theme) => ({ android_ripple: { color: theme.colors.buttonTransparent } }) }
        >
            <View style={{ flex: 1 }}>
                <Text
                    style={ styles.text }
                    testID="section-btn-text"
                >
                    { text }
                </Text>

                <Text
                    style={ styles.subText }
                    testID="section-btn-sub-text"
                >
                    { subText }
                </Text>
            </View>

            { children }
        </UniPressable>
    );
}