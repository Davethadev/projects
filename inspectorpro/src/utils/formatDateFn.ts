// dateFormatter.ts
import { format, parseISO, isValid } from 'date-fns';

const getOrdinalSuffix = (day: number) => {
    const j = day % 10;
    const k = day % 100;
    if (j === 1 && k !== 11) {
        return `${day}st`;
    }
    if (j === 2 && k !== 12) {
        return `${day}nd`;
    }
    if (j === 3 && k !== 13) {
        return `${day}rd`;
    }
    return `${day}th`;
};

export const formatDateFn = (dateInput: string | Date) => {
    const date = typeof dateInput === 'string' ? parseISO(dateInput) : dateInput;
    if (!isValid(date)) {
        // throw new Error('Invalid date');
        return;
    }
    const day = date.getDate();
    const monthYear = format(date, 'MMM yyyy');
    const dayWithSuffix = getOrdinalSuffix(day);
    return `${dayWithSuffix} ${monthYear}`;
};

