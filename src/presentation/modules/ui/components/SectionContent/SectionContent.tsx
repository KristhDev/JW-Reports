import { ReactNode, FC, PropsWithChildren } from 'react';
import { View } from 'react-native';

/* Components */
import { InfoText } from '../InfoText';

/* Interfaces */
import { SectionContentProps } from './interfaces';

/* Styles */
import { styles } from './styles';

/**
 * This component renders the content of a section with title that
 * describe the content of the section.
 *
 * @param {SectionContentProps} props { containerStyle: StyleProp<ViewStyle>, children: ReactNode, title: string } - This is the
 * props for functionality of the component
 * - containerStyle: This is the style of the container, default is `undefined`
 * - children: This is the children of the section
 * - title: This is the title of the section
 * @return {ReactNode} Return jsx element to render section
 */
export const SectionContent: FC<PropsWithChildren<SectionContentProps>> = ({ containerStyle, children, title }): ReactNode => {
    return (
        <View style={[ styles.sectionContainer, containerStyle ]}>
            <InfoText
                containerStyle={ styles.infoTextContainer }
                text={ title }
                textStyle={ styles.sectionTitle }
            />

            { children }
        </View>
    );
}