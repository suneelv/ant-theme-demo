import { useState } from 'react';
import { Button, Flex, Splitter, Tag, Typography, theme } from 'antd';

const { Text, Title } = Typography;

interface SensorRecord {
    id: string;
    name: string;
    location: string;
    temperature: string;
    co2: string;
    status: 'Online' | 'Calibration due';
}

const SENSORS: readonly SensorRecord[] = [
    {
        id: 'as-01',
        name: 'Air Sensor 01',
        location: 'North Campus / Building A / Floor 2 / Room 204',
        temperature: '21.4 °C',
        co2: '412 ppm',
        status: 'Online',
    },
    {
        id: 'as-02',
        name: 'Air Sensor 02',
        location: 'North Campus / Building A / Floor 2 / Room 208',
        temperature: '22.1 °C',
        co2: '485 ppm',
        status: 'Online',
    },
    {
        id: 'as-03',
        name: 'Air Sensor 03',
        location: 'North Campus / Building A / Floor 2 / East Lobby',
        temperature: '20.8 °C',
        co2: '530 ppm',
        status: 'Calibration due',
    },
];

export const SplitterDemo = () => {
    const { token } = theme.useToken();
    const [selected, setSelected] = useState<SensorRecord>(SENSORS[0]);

    return (
        <Splitter
            style={{
                height: 220,
                border: `1px solid ${token.colorBorderSecondary}`,
                borderRadius: token.borderRadiusLG,
            }}
        >
            <Splitter.Panel defaultSize="38%" min="24%" max="60%" collapsible>
                <Flex vertical gap={token.marginXS} style={{ padding: token.paddingSM }}>
                    <Text type="secondary">Floor 2 sensors</Text>
                    {SENSORS.map((sensor) => (
                        <Button
                            key={sensor.id}
                            type={sensor.id === selected.id ? 'primary' : 'default'}
                            style={{ justifyContent: 'flex-start' }}
                            onClick={() => setSelected(sensor)}
                        >
                            {sensor.name}
                        </Button>
                    ))}
                </Flex>
            </Splitter.Panel>
            <Splitter.Panel>
                <Flex vertical gap={token.marginXS} style={{ padding: token.paddingMD }}>
                    <Flex justify="space-between" align="center" wrap gap={token.marginXS}>
                        <Title level={5} style={{ margin: 0 }}>
                            {selected.name}
                        </Title>
                        <Tag color={selected.status === 'Online' ? 'success' : 'warning'} variant="filled">
                            {selected.status}
                        </Tag>
                    </Flex>
                    <Text type="secondary">{selected.location}</Text>
                    <Text>
                        Temperature: <Text strong>{selected.temperature}</Text> · CO2: <Text strong>{selected.co2}</Text>
                    </Text>
                </Flex>
            </Splitter.Panel>
        </Splitter>
    );
};

