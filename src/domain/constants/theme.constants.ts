import type { Theme } from '../types';

export const themes: Record<Uppercase<Theme | 'default'>, Theme | 'default'> = {
    DARK: 'dark',
    DEFAULT: 'default',
    LIGHT: 'light'
}
