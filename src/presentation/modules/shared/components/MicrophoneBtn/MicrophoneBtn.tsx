import { ReactNode, FC } from 'react';
import { Pressable } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { withUnistyles } from 'react-native-unistyles';

/* Interfaces */
import { MicrophoneBtnProps } from './interfaces';

const UniIonicons = withUnistyles(Ionicons);

/**
 * A simple button to toggle recording with a microphone icon.
 *
 * @param {MicrophoneBtnProps} props Component props.
 * @returns {ReactNode} The component.
 */
export const MicrophoneBtn: FC<MicrophoneBtnProps> = ({ onPress, isRecording, disabled }): ReactNode => {
    return (
        <Pressable
            disabled={ disabled }
            onPress={ onPress }
        >
            <UniIonicons
                name={ (isRecording) ? 'mic-off-outline' : 'mic-outline' }
                uniProps={ (theme) => ({
                    color: theme.colors.icon,
                    size: theme.fontSizes.icon
                }) }
            />
        </Pressable>
    );
}