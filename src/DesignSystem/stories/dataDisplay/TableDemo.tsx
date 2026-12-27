import { useState } from 'react';
import type { Key } from 'react';
import { Badge, Button, Dropdown, Table, Tag, Typography } from 'antd';
import type { MenuProps, TableColumnsType } from 'antd';
import { MoreOutlined } from '@ant-design/icons';

const { Text } = Typography;

type DeviceHealth = 'Online' | 'Warning' | 'Offline';

interface SensorRecord {
    key: string;
    device: string;
    building: string;
    room: string;
    health: DeviceHealth;
    zoneType: string;
    temperature: number;
}

const SENSOR_ROWS: SensorRecord[] = [
    { key: '1', device: 'Air Sensor 01', building: 'Building A', room: 'Floor 2 · Room 204', health: 'Online', zoneType: 'Meeting', temperature: 21.4 },
    { key: '2', device: 'Air Sensor 02', building: 'Building A', room: 'Floor 2 · Room 208', health: 'Warning', zoneType: 'Open Desk', temperature: 24.8 },
    { key: '3', device: 'HVAC Controller 01', building: 'Building A', room: 'Floor 1 · Lobby', health: 'Online', zoneType: 'Common', temperature: 20.9 },
    { key: '4', device: 'Air Sensor 03', building: 'Building B', room: 'Floor 3 · Room 305', health: 'Offline', zoneType: 'Meeting', temperature: 26.6 },
    { key: '5', device: 'Occupancy Node 04', building: 'Building B', room: 'Floor 1 · Atrium', health: 'Online', zoneType: 'Common', temperature: 21.8 },
];

const BADGE_STATUS: Record<DeviceHealth, 'success' | 'warning' | 'error'> = { Online: 'success', Warning: 'warning', Offline: 'error' };

const ROW_ACTIONS: MenuProps['items'] = [
    { key: 'inspect', label: 'View live telemetry' },
    { key: 'calibrate', label: 'Run calibration check' },
    { type: 'divider' },
    { key: 'mute', label: 'Mute alerts (1h)', danger: true },
];

const COLUMNS: TableColumnsType<SensorRecord> = [
    { title: 'Device', dataIndex: 'device', key: 'device', sorter: (a, b) => a.device.localeCompare(b.device) },
    {
        title: 'Location',
        key: 'location',
        filters: [{ text: 'Building A', value: 'Building A' }, { text: 'Building B', value: 'Building B' }],
        onFilter: (value, record) => record.building === value,
        render: (_, record) => `${record.building} · ${record.room}`,
    },
    { title: 'Zone', dataIndex: 'zoneType', key: 'zoneType', render: (zone: string) => <Tag color="processing">{zone}</Tag> },
    { title: 'Status', dataIndex: 'health', key: 'health', render: (h: DeviceHealth) => <Badge status={BADGE_STATUS[h]} text={h} /> },
    {
        title: 'Temp (°C)',
        dataIndex: 'temperature',
        key: 'temperature',
        align: 'right',
        sorter: (a, b) => a.temperature - b.temperature,
        render: (temp: number) => `${temp.toFixed(1)} °C`,
    },
    {
        title: '',
        key: 'actions',
        width: 48,
        align: 'right',
        render: () => (
            <Dropdown menu={{ items: ROW_ACTIONS }} trigger={['click']}>
                <Button type="text" size="small" icon={<MoreOutlined />} aria-label="Row actions" />
            </Dropdown>
        ),
    },
];

export const TableDemo = () => {
    const [selectedKeys, setSelectedKeys] = useState<Key[]>(['1']);

    return (
        <Table<SensorRecord>
            size="middle"
            columns={COLUMNS}
            dataSource={SENSOR_ROWS}
            rowSelection={{ selectedRowKeys: selectedKeys, onChange: setSelectedKeys }}
            pagination={{ pageSize: 4 }}
            summary={(pageData) => {
                const avg = pageData.length ? pageData.reduce((s, r) => s + r.temperature, 0) / pageData.length : 0;
                return (
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={5}>
                            <Text strong>Page average ({pageData.length} shown, {selectedKeys.length} selected)</Text>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={5} align="right"><Text strong>{avg.toFixed(1)} °C</Text></Table.Summary.Cell>
                        <Table.Summary.Cell index={6} />
                    </Table.Summary.Row>
                );
            }}
        />
    );
};

