import { useState } from 'react';
import { Flex, TimePicker, Typography } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';

const { Text } = Typography;

const BASE_TIME = dayjs('2026-03-16T09:30:00');
const SHIFT_RANGE: [Dayjs, Dayjs] = [
    dayjs('2026-03-16T09:30:00'),
    dayjs('2026-03-16T17:30:00'),
];

export const TimePickerDemo = () => {
    const [startTime, setStartTime] = useState<Dayjs | null>(BASE_TIME);

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <TimePicker value={startTime} onChange={setStartTime} />
                <TimePicker.RangePicker defaultValue={SHIFT_RANGE} />
                <TimePicker minuteStep={15} format="HH:mm" defaultValue={BASE_TIME} />
                <Text type="secondary">
                    HVAC ramp-up: {startTime ? startTime.format('HH:mm') : 'Unset'}
                </Text>
            </Flex>

            <Flex wrap gap={12} align="center">
                <TimePicker size="large" defaultValue={BASE_TIME} />
                <TimePicker defaultValue={BASE_TIME} />
                <TimePicker size="small" defaultValue={BASE_TIME} />
                <TimePicker status="error" defaultValue={BASE_TIME} />
            </Flex>
        </Flex>
    );
};

