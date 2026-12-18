/* Interfaces */
import { Pioner } from '@domain/types';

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