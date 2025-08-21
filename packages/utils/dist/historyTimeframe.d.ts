import { HistoryTimeframe } from '@shapeshiftoss/types';
import dayjs from 'dayjs';
export declare const getHistoryTimeframeBounds: (timeframe: HistoryTimeframe, end?: dayjs.Dayjs) => {
    start: dayjs.Dayjs;
    end: dayjs.Dayjs;
};
