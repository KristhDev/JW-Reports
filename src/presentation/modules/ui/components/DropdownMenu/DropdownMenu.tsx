import { FC, ReactNode } from 'react';
import { Text } from 'react-native';

import { Menu, MenuOption, MenuOptions, MenuTrigger } from 'react-native-popup-menu';

import { DropdownMenuProps } from './interfaces';

import { themeStyles } from '@theme/styles';

export const DropdownMenu: FC<DropdownMenuProps> = ({ items, onClose, open }): ReactNode => {
    return (
        <Menu
            onBackdropPress={ onClose }
            opened={ open }
            style={ themeStyles.menuPosition }
        >
            <MenuTrigger text="" />

            <MenuOptions optionsContainerStyle={ themeStyles.menuContainer(220) }>
                { items.map((item, index) => (
                    <MenuOption
                        key={ `${ index }-${ item.label }` }
                        onSelect={ item.onPress }
                    >
                        <Text style={ themeStyles.menuItemText }>
                            { item.label }
                        </Text>
                    </MenuOption>
                )) }
            </MenuOptions>
        </Menu>
    );
}