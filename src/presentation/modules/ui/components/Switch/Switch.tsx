import { ReactNode, FC } from 'react';
import { Switch as RNSwitch } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';

/* Interfaces */
import { SwitchProps } from './interfaces';

const UniSwitch = withUnistyles(RNSwitch);

/**
 * This component is a switch that can be used to toggle a boolean value.
 *
 * @param {SwitchProps}
 * @return {ReactNode} The switch component.
 */
export const Switch: FC<SwitchProps> = ({ onChange, value }): ReactNode => {
    return (
        <UniSwitch
            onChange={ (e) => onChange(e.nativeEvent.value) }
            testID="switch"
            value={ value }
            uniProps={ (theme) => ({
                thumbColor: value ? theme.colors.button : theme.colors.switchThumb,
                trackColor: { false: theme.colors.switchTrack, true: theme.colors.buttonTranslucent }
            }) }
        />
    );
}