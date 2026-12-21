import { Pioner } from './auth.interfaces';

export interface CourseFormValues {
    personName: string;
    personAbout: string;
    personAddress: string;
    publication: string;
}

export interface LessonFormValues {
    description: string;
    nextLesson: Date;
}

export interface PreachingFormValues {
    day: Date;
    initHour: Date;
    finalHour: Date;
}

export interface ReturnVisitFormValues {
    personName: string;
    about: string;
    address: string;
    nextVisit: Date;
}

export interface SignUpData {
    name: string;
    surname: string;
    email: string;
    password: string;
}

export interface ProfileData {
    name: string;
    surname: string;
    pioner: Pioner;
    hoursRequirement: number;
    hoursLDC: boolean;
}
