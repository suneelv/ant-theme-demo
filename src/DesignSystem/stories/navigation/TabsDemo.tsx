import { useState } from 'react';
import { Button, Flex, Tabs, Typography, theme } from 'antd';
import { BankOutlined, DashboardOutlined, DownloadOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Text } = Typography;

const SECTION_ITEMS = [
    { key: 'telemetry', label: 'Live telemetry', children: 'Air Sensor 01 in Room 204 reports 21.4 °C and 412 ppm CO2.' },
    { key: 'thresholds', label: 'Alert thresholds', children: 'Floor 2 CO2 warning triggers at 800 ppm.' },
    { key: 'history', label: 'Calibration log', children: 'Last calibrated 14 days ago in Building A.' },
];

const CARD_ITEMS = [
    { key: 'room-204', label: 'Room 204', children: 'North Campus · Building A · Floor 2 · Room 204' },
    { key: 'room-208', label: 'Room 208', children: 'North Campus · Building A · Floor 2 · Room 208' },
    { key: 'lobby', label: 'East Lobby', children: 'North Campus · Building A · Floor 2 · East Lobby' },
];

const ICON_ITEMS = [
    { key: 'campus', label: 'North Campus', icon: <BankOutlined />, children: '3 buildings active' },
    { key: 'floor', label: 'Floor 2', icon: <EnvironmentOutlined />, children: '18 rooms monitored' },
    { key: 'sensor', label: 'Air Sensor 01', icon: <DashboardOutlined />, children: 'Sampling every 60 seconds' },
];

export const TabsDemo = () => {
    const { token } = theme.useToken();
    const [exportedCount, setExportedCount] = useState(0);

    return (
        <Flex vertical gap={token.marginMD}>
            <Tabs
                items={SECTION_ITEMS}
                tabBarExtraContent={
                    <Button
                        size="small"
                        icon={<DownloadOutlined />}
                        onClick={() => setExportedCount((count) => count + 1)}
                    >
                        {exportedCount > 0 ? `Exported (${exportedCount})` : 'Export Room 204'}
                    </Button>
                }
            />

            <Tabs items={ICON_ITEMS} />

            <Flex vertical gap={token.marginXS}>
                <Text type="secondary">Card tabs: large (48px), default (40px), and small (32px)</Text>
                <Tabs type="card" size="large" items={CARD_ITEMS} />
                <Tabs type="card" items={CARD_ITEMS} />
                <Tabs type="card" size="small" items={CARD_ITEMS} />
            </Flex>
        </Flex>
    );
};

