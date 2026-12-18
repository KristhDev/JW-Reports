import dayjs from 'dayjs';

import { DATE_FORMATS } from '@domain/constants';

export const toSqlDateTime = (date: Date | string | number = new Date()): string =>
    dayjs(date).format(DATE_FORMATS.SQL_DATETIME);

export const toDateOnly = (date: Date | string | number): string =>
    dayjs(date).format(DATE_FORMATS.DATE_ONLY);
