import { Pioner } from '@infrastructure/interfaces';

export const pioners: Record<Uppercase<Pioner>, Pioner> = {
    AUXILIAR: 'auxiliar',
    ESPECIAL: 'especial',
    NINGUNO: 'ninguno',
    REGULAR: 'regular'
}