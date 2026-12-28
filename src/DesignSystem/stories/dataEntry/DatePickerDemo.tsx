import { useState } from 'react';
import { DatePicker, Flex } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';

const { RangePicker } = DatePicker;

const BASE_DATE = dayjs('2026-03-16');
const INITIAL_RANGE: [Dayjs, Dayjs] = [dayjs('2026-03-16'), dayjs('2026-03-20')];
const INITIAL_MULTIPLE: Dayjs[] = [
    dayjs('2026-03-16'),
    dayjs('2026-03-18'),
    dayjs('2026-03-20'),
];

export const DatePickerDemo = () => {
    const [inspectionDate, setInspectionDate] = useState<Dayjs | null>(BASE_DATE);

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <DatePicker value={inspectionDate} onChange={setInspectionDate} />
                <RangePicker defaultValue={INITIAL_RANGE} />
            </Flex>

            <Flex wrap gap={12} align="center">
                <DatePicker
                    multiple
                    maxTagCount="responsive"
                    defaultValue={INITIAL_MULTIPLE}
                    style={{ width: 280 }}
                />
                <DatePicker picker="week" defaultValue={BASE_DATE} />
                <DatePicker picker="month" defaultValue={BASE_DATE} />
            </Flex>

            <Flex wrap gap={12} align="center">
                <DatePicker size="large" defaultValue={BASE_DATE} />
                <DatePicker defaultValue={BASE_DATE} />
                <DatePicker size="small" defaultValue={BASE_DATE} />
                <DatePicker status="error" defaultValue={BASE_DATE} />
            </Flex>
        </Flex>
    );
};

