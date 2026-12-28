import { useState } from 'react';
import { Alert, Button, Flex, Space, theme } from 'antd';

export const AlertDemo = () => {
    const { token } = theme.useToken();
    const [acknowledged, setAcknowledged] = useState(false);

    return (
        <Flex vertical gap={token.marginSM}>
            <Alert
                banner
                type="warning"
                title="Scheduled HVAC switchover for North Campus · Building A starts at 22:00."
            />

            <Alert
                type="success"
                showIcon
                title="Air Sensor 01 calibrated in Room 204 (21.4 °C · 412 ppm CO2)."
            />

            <Alert
                type="info"
                showIcon
                closable
                title="Floor 2 occupancy schedule updated"
                description="Fresh-air intake ramps automatically between 08:00 and 18:00 across Building A."
            />

            <Alert
                type="warning"
                showIcon
                closable
                title="Filter replacement due in 5 days for Floor 2 supply unit."
            />

            <Alert
                type={acknowledged ? 'success' : 'error'}
                showIcon
                title={
                    acknowledged
                        ? 'Room 204 CO2 spike acknowledged by facilities desk'
                        : 'High CO2 reading detected in Room 204'
                }
                description="Air Sensor 01 reported 1,050 ppm for 10 consecutive minutes on Floor 2."
                action={
                    <Space orientation="vertical" size={token.marginXXS}>
                        <Button
                            size="small"
                            type="primary"
                            onClick={() => setAcknowledged((prev) => !prev)}
                        >
                            {acknowledged ? 'Reopen alert' : 'Acknowledge'}
                        </Button>
                        <Button size="small" danger disabled={acknowledged}>
                            Boost airflow
                        </Button>
                    </Space>
                }
            />
        </Flex>
    );
};

