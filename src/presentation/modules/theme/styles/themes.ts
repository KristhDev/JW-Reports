import { borderRadius } from './border-radius';
import { darkColors, lightColors } from './colors';
import { fontSizes } from './font-sizes';
import { margins } from './margins';
import { sizes } from './sizes';

export const lightTheme = {
    borderRadius,
    colors: lightColors,
    fontSizes,
    margins,
    sizes
} as const;

export const darkTheme = {
    borderRadius,
    colors: darkColors,
    fontSizes,
    margins,
    sizes
} as const;