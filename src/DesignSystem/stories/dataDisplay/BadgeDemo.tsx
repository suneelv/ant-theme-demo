import { useState } from 'react';
import { Avatar, Badge, Button, Card, Flex, Space, Typography, theme } from 'antd';
import { AlertOutlined, BellOutlined, MinusOutlined, PlusOutlined } from '@ant-design/icons';

const { Text } = Typography;

export const BadgeDemo = () => {
    const { token } = theme.useToken();
    const [alertCount, setAlertCount] = useState(4);

    return (
        <Flex vertical gap={20}>
            <Flex wrap gap={24} align="center">
                <Badge count={alertCount}>
                    <Avatar shape="square" icon={<BellOutlined />} />
                </Badge>
                <Badge count={128} overflowCount={99}>
                    <Avatar shape="square" icon={<AlertOutlined />} />
                </Badge>
                <Badge dot>
                    <Button icon={<BellOutlined />}>Floor 2 Feed</Button>
                </Badge>
                <Space.Compact size="small">
                    <Button
                        icon={<MinusOutlined />}
                        aria-label="Decrease alerts"
                        onClick={() => setAlertCount((count) => Math.max(0, count - 1))}
                    />
                    <Button
                        icon={<PlusOutlined />}
                        aria-label="Increase alerts"
                        onClick={() => setAlertCount((count) => count + 1)}
                    />
                </Space.Compact>
            </Flex>

            <Flex wrap gap={20} align="center">
                <Badge status="success" text="Online (42)" />
                <Badge status="processing" text="Syncing (3)" />
                <Badge status="warning" text="Threshold warning (2)" />
                <Badge status="error" text="Offline (1)" />
                <Badge status="default" text="Decommissioned (5)" />
            </Flex>

            <div style={{ maxWidth: 320 }}>
                <Badge.Ribbon text="Priority Zone" color={token.colorPrimary}>
                    <Card size="small" title="Room 204 · Air Sensor 01">
                        <Text type="secondary">North Campus · Building A · Floor 2</Text>
                    </Card>
                </Badge.Ribbon>
            </div>
        </Flex>
    );
};

