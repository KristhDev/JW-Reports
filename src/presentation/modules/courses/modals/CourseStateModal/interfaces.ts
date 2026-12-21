import { CourseState } from '@domain/types';
import { ModalProps } from '@ui/interfaces';

export interface CourseStateModalProps extends ModalProps {
    state: Exclude<CourseState, 'active'>;
}