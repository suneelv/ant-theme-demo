import { useState } from 'react';
import { Flex, Radio } from 'antd';

const SCHEDULE_OPTIONS = [
    { value: 'occupied', label: 'Occupied hours (07:00 to 19:00)' },
    { value: 'continuous', label: 'Continuous 24/7 monitoring' },
    { value: 'eco', label: 'Weekend setback mode' },
];

export const RadioDemo = () => {
    const [zoneMode, setZoneMode] = useState<string>('auto');
    const [windowRange, setWindowRange] = useState<string>('day');

    return (
        <Flex vertical gap={16}>
            <Radio.Group value={zoneMode} onChange={(event) => setZoneMode(event.target.value)}>
                <Radio value="auto">Automatic</Radio>
                <Radio value="comfort">Comfort boost</Radio>
                <Radio value="standby">Standby</Radio>
                <Radio value="locked" disabled>
                    Override locked
                </Radio>
            </Radio.Group>

            <Radio.Group
                defaultValue="occupied"
                options={SCHEDULE_OPTIONS}
                style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
            />

            <Flex wrap gap={12} align="center">
                <Radio.Group
                    value={windowRange}
                    onChange={(event) => setWindowRange(event.target.value)}
                >
                    <Radio.Button value="day">Day</Radio.Button>
                    <Radio.Button value="week">Week</Radio.Button>
                    <Radio.Button value="month">Month</Radio.Button>
                </Radio.Group>

                <Radio.Group
                    buttonStyle="solid"
                    value={windowRange}
                    onChange={(event) => setWindowRange(event.target.value)}
                >
                    <Radio.Button value="day">Day</Radio.Button>
                    <Radio.Button value="week">Week</Radio.Button>
                    <Radio.Button value="month">Month</Radio.Button>
                </Radio.Group>
            </Flex>

            <Flex wrap gap={12} align="center">
                <Radio.Group size="large" defaultValue="floor-2" buttonStyle="solid">
                    <Radio.Button value="floor-1">Floor 1</Radio.Button>
                    <Radio.Button value="floor-2">Floor 2</Radio.Button>
                </Radio.Group>
                <Radio.Group size="small" defaultValue="floor-2" buttonStyle="solid">
                    <Radio.Button value="floor-1">Floor 1</Radio.Button>
                    <Radio.Button value="floor-2">Floor 2</Radio.Button>
                </Radio.Group>
            </Flex>
        </Flex>
    );
};

