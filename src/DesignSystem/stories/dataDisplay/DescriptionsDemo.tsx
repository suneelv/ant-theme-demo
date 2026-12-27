import { Badge, Descriptions, Flex, Tag } from 'antd';
import type { DescriptionsProps } from 'antd';

const DEVICE_METADATA: DescriptionsProps['items'] = [
    { key: 'asset', label: 'Asset', children: 'Air Sensor 01' },
    { key: 'status', label: 'Status', children: <Badge status="success" text="Online" /> },
    { key: 'campus', label: 'Campus', children: 'North Campus' },
    { key: 'space', label: 'Location', children: 'Building A · Floor 2 · Room 204' },
    { key: 'reading', label: 'Current reading', children: '21.4 °C · 44% RH · 520 ppm CO₂' },
    { key: 'firmware', label: 'Firmware', children: <Tag color="processing">v4.2.1</Tag> },
];

const COMPACT_ITEMS: DescriptionsProps['items'] = [
    { key: 'zone', label: 'HVAC Zone', children: 'Zone A2-East' },
    { key: 'interval', label: 'Telemetry interval', children: '30 seconds' },
    { key: 'calibrated', label: 'Last calibrated', children: '2026-03-16 09:30' },
];

export const DescriptionsDemo = () => (
    <Flex vertical gap={20}>
        <Descriptions
            title="Asset telemetry metadata"
            bordered
            column={2}
            items={DEVICE_METADATA}
        />

        <Descriptions
            title="Compact inspector summary"
            bordered
            size="small"
            column={1}
            items={COMPACT_ITEMS}
        />

        <Descriptions
            title="Vertical room profile"
            bordered
            layout="vertical"
            column={3}
            items={COMPACT_ITEMS}
        />
    </Flex>
);

