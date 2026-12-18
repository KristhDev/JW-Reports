/* Interfaces */
import { Pioner } from '@infrastructure/interfaces';

export interface UserEntity {
    id: string;
    name: string;
    surname: string;
    email: string;
    pioner: Pioner;
    hoursRequirement: number;
    hoursLDC: boolean;
    createdAt: string;
    updatedAt: string;
}