import { ReactNode, FC, useEffect, useState } from 'react';
import { View, TextInput, Pressable } from 'react-native';
import { withUnistyles } from 'react-native-unistyles';
import Ionicons from '@react-native-vector-icons/ionicons';

/* Hooks */
import { useTranslation, useUI } from '@ui/hooks';

/* Interfaces */
import { SearchInputProps } from './interfaces';

/* Styles */
import { themeStyles } from '@theme/styles';
import { styles } from './styles';

const UniIonicons = withUnistyles(Ionicons);
const UniPressable = withUnistyles(Pressable);
const UniTextInput = withUnistyles(TextInput);

/**
 * This component is responsible for displaying a text box to perform searches
 * depending on the props that are sent to it.
 *
 * @param {SearchInputProps} props
 * @return {ReactNode} Return jsx element to render search input
 */
export const SearchInput: FC<SearchInputProps> = ({ onClean, onSearch, refreshing, searchTerm, style }): ReactNode => {
    const [ searchText, setSearchText ] = useState<string>(searchTerm);
    const [ isFocused, setIsFocused ] = useState<boolean>(false);

    const { keyboard } = useUI();
    const { translate } = useTranslation();

    /**
     * When the user clicks the clear button, clear the search text, call the onClean function, and set
     * the isFocused state to false.
     *
     * @return {void} This function does not return any value.
     */
    const handleClearInput = (): void => {
        setSearchText('');
        onClean();
        setIsFocused(false);
    }

    /**
     * Effect to clear text input then change refreshing
     */
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (refreshing) handleClearInput();
    }, [ refreshing ]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (!keyboard.isVisible) setIsFocused(false);
    }, [ keyboard ]);

    return (
        <View style={[ styles.searchInputContainer, style ]}>
            <View style={ themeStyles.focusExternalBorder(isFocused) }>
                <View style={ themeStyles.defaultBorder(isFocused) }>
                    <View
                        style={[
                            themeStyles.formControl,
                            themeStyles.focusInternalBorder(isFocused)
                        ]}
                    >
                        <UniIonicons
                            name="search-outline"
                            uniProps={ (theme) => ({
                                color: theme.colors.icon,
                                size: theme.fontSizes.icon
                            }) }
                        />

                        <UniTextInput
                            autoCorrect={ false }
                            onBlur={ () => setIsFocused(false) }
                            onChangeText={ setSearchText }
                            onFocus={ () => setIsFocused(true) }
                            onSubmitEditing={ () => onSearch(searchText) }
                            placeholder={ translate('forms.placeholders.search') }
                            returnKeyType="search"
                            style={ themeStyles.formInput }
                            testID="search-input-text-input"
                            uniProps={ (theme) => ({
                                cursorColor: theme.colors.button,
                                placeholderTextColor: theme.colors.icon
                            }) }
                            value={ searchText }
                        />

                        <View style={ styles.cleanBtnWrapper }>
                            <UniPressable
                                uniProps={ (theme) => ({ android_ripple: { color: theme.colors.buttonTransparent } }) }
                                disabled={ searchText.length === 0}
                                onPress={ handleClearInput }
                                style={ styles.cleanBtn }
                                testID="search-input-clear-btn"
                            >
                                <UniIonicons
                                    name="close-outline"
                                    uniProps={ (theme) => ({
                                        color: (searchText.length === 0) ? 'transparent' : theme.colors.icon,
                                        size: theme.fontSizes.icon
                                    }) }
                                />
                            </UniPressable>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}