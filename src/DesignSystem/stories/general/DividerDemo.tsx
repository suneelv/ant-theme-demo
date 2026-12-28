import { useState } from 'react';
import { Divider, Flex, Typography, theme } from 'antd';

const { Text, Link } = Typography;

export const DividerDemo = () => {
    const { token } = theme.useToken();
    const [lastAction, setLastAction] = useState('Monitoring active');

    return (
        <Flex vertical style={{ width: '100%' }}>
            <Flex justify="space-between" align="center" wrap gap={token.marginXS}>
                <Text strong>North Campus · Building A</Text>
                <Text type="secondary">Floor 2 · Room 204</Text>
            </Flex>

            <Divider />

            <Text type="secondary">
                Air Sensor 01 reports 21.4 °C and 412 ppm CO2. Next scheduled calibration runs at 06:00.
            </Text>

            <Divider variant="dashed" />

            <Divider titlePlacement="start" plain>
                Room 204 quick actions
            </Divider>

            <Flex align="center" wrap gap={token.marginXXS}>
                <Link onClick={() => setLastAction('Calibrated Air Sensor 01')}>Calibrate sensor</Link>
                <Divider orientation="vertical" />
                <Link onClick={() => setLastAction('Exported Floor 2 log')}>Export log</Link>
                <Divider orientation="vertical" />
                <Link onClick={() => setLastAction('Muted Room 204 alerts')}>Mute 1 hour</Link>
                <Divider orientation="vertical" />
                <Text type="secondary">Status: {lastAction}</Text>
            </Flex>
        </Flex>
    );
};

