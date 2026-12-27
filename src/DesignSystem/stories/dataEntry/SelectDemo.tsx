import { useState } from 'react';
import { Flex, Select } from 'antd';

const CAMPUS_WINGS = [
    { value: 'north-a', label: 'North Campus - Building A' },
    { value: 'north-b', label: 'North Campus - Building B' },
    { value: 'south-c', label: 'South Campus - Building C' },
    { value: 'annex', label: 'West Annex (Offline)', disabled: true },
];

const GROUPED_ROOMS = [
    {
        label: 'Building A · Floor 2',
        options: [
            { value: 'room-201', label: 'Room 201 · Focus Hub' },
            { value: 'room-204', label: 'Room 204 · Boardroom' },
        ],
    },
    {
        label: 'Building B · Floor 1',
        options: [
            { value: 'room-102', label: 'Room 102 · Reception' },
            { value: 'room-108', label: 'Room 108 · Training Lab' },
        ],
    },
];

const SENSOR_TYPES = [
    { value: 'co2', label: 'CO₂' },
    { value: 'temp', label: 'Temperature' },
    { value: 'humidity', label: 'Humidity' },
    { value: 'occupancy', label: 'Occupancy' },
];

export const SelectDemo = () => {
    const [selectedWing, setSelectedWing] = useState<string>('north-a');
    const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['co2', 'temp', 'occupancy']);

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <Select
                    showSearch
                    optionFilterProp="label"
                    style={{ width: 240 }}
                    value={selectedWing}
                    onChange={setSelectedWing}
                    options={CAMPUS_WINGS}
                />
                <Select
                    allowClear
                    style={{ width: 240 }}
                    defaultValue="room-204"
                    placeholder="Select room"
                    options={GROUPED_ROOMS}
                />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Select
                    mode="multiple"
                    maxTagCount="responsive"
                    style={{ width: 280 }}
                    value={selectedMetrics}
                    onChange={setSelectedMetrics}
                    options={SENSOR_TYPES}
                    placeholder="Filter telemetry metrics"
                />
                <Select
                    mode="tags"
                    style={{ width: 260 }}
                    defaultValue={['Floor 2', 'HVAC']}
                    options={[
                        { value: 'Floor 2', label: 'Floor 2' },
                        { value: 'HVAC', label: 'HVAC' },
                        { value: 'Lighting', label: 'Lighting' },
                    ]}
                    placeholder="Add zone tags"
                />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Select size="large" style={{ width: 180 }} defaultValue="north-a" options={CAMPUS_WINGS} />
                <Select style={{ width: 180 }} defaultValue="north-a" options={CAMPUS_WINGS} />
                <Select size="small" style={{ width: 180 }} defaultValue="north-a" options={CAMPUS_WINGS} />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Select loading style={{ width: 180 }} placeholder="Loading zones" options={CAMPUS_WINGS} />
                <Select status="error" style={{ width: 180 }} defaultValue="north-b" options={CAMPUS_WINGS} />
                <Select disabled style={{ width: 180 }} defaultValue="north-a" options={CAMPUS_WINGS} />
            </Flex>
        </Flex>
    );
};

