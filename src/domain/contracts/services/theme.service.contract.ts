import { ItemOption } from '@domain/types';

export abstract class ThemeServiceContract {
    public abstract get THEME_OPTIONS(): ItemOption[];
}