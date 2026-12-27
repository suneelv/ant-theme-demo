import { useState } from 'react';
import { Badge, Button, Card, Flex, Tag, Typography, theme } from 'antd';

const { Text } = Typography;

const ROOM_TABS = [
    { key: 'climate', label: 'Climate' },
    { key: 'occupancy', label: 'Occupancy' },
    { key: 'schedule', label: 'Schedule' },
];

const TAB_DETAILS: Record<string, string> = {
    climate: 'Air Sensor 01 reports 21.4 °C, 44% RH, and 520 ppm CO₂ with supply airflow balanced.',
    occupancy: '6 of 12 seats occupied in Building A, Floor 2, Room 204 over the past 30 minutes.',
    schedule: 'Next reservation starts at 14:00 for North Campus Operations Sync.',
};

export const CardDemo = () => {
    const { token } = theme.useToken();
    const [activeTab, setActiveTab] = useState('climate');

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={16} align="flex-start">
                <Card
                    variant="outlined"
                    title="Room 204 · Boardroom"
                    extra={<Button type="link" size="small">Details</Button>}
                    style={{ width: 280 }}
                >
                    <Flex justify="space-between" align="center">
                        <Text type="secondary">North Campus · Floor 2</Text>
                        <Tag color="success">21.4 °C</Tag>
                    </Flex>
                </Card>

                <Card
                    size="small"
                    variant="outlined"
                    title="Air Sensor 01 (Small · 16px pad)"
                    extra={<Badge status="success" text="Online" />}
                    style={{ width: 280 }}
                >
                    <Text type="secondary">Last heartbeat 12 seconds ago · 520 ppm CO₂</Text>
                </Card>

                <div
                    style={{
                        padding: 12,
                        borderRadius: token.borderRadiusLG,
                        background: token.colorFillQuaternary,
                    }}
                >
                    <Card size="small" variant="borderless" title="Borderless surface card" style={{ width: 256 }}>
                        <Text type="secondary">Sits cleanly inside tinted dashboard containers.</Text>
                    </Card>
                </div>
            </Flex>

            <Card
                title="Building A · Floor 2 Zone Summary"
                extra={<Tag color="processing">Live</Tag>}
                tabList={ROOM_TABS}
                activeTabKey={activeTab}
                onTabChange={setActiveTab}
            >
                <Text>{TAB_DETAILS[activeTab]}</Text>
            </Card>
        </Flex>
    );
};

