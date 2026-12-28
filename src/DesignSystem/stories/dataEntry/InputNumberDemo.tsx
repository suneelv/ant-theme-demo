import { useState } from 'react';
import { Flex, InputNumber, Typography } from 'antd';

const { Text } = Typography;

export const InputNumberDemo = () => {
    const [setpoint, setSetpoint] = useState<number | null>(21.5);
    const [floorArea, setFloorArea] = useState<number | null>(145);

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <InputNumber<number>
                    min={16}
                    max={28}
                    step={0.5}
                    value={setpoint}
                    onChange={setSetpoint}
                    suffix="°C"
                    style={{ width: 150 }}
                />
                <InputNumber<number>
                    min={10}
                    max={2000}
                    step={5}
                    value={floorArea}
                    onChange={setFloorArea}
                    suffix="m²"
                    style={{ width: 160 }}
                />
                <InputNumber<number>
                    min={1}
                    max={40}
                    defaultValue={2}
                    prefix="Floor"
                    style={{ width: 150 }}
                />
                <Text type="secondary">
                    Room 204 target: {setpoint ?? 0} °C across {floorArea ?? 0} m²
                </Text>
            </Flex>

            <Flex wrap gap={12} align="center">
                <InputNumber size="large" min={0} max={100} defaultValue={48} suffix="%" style={{ width: 140 }} />
                <InputNumber min={0} max={100} defaultValue={45} suffix="%" style={{ width: 140 }} />
                <InputNumber size="small" min={0} max={100} defaultValue={42} suffix="%" style={{ width: 140 }} />
            </Flex>

            <Flex wrap gap={12} align="center">
                <InputNumber status="error" min={0} max={30} defaultValue={33.4} suffix="°C" style={{ width: 150 }} />
                <InputNumber disabled defaultValue={22} suffix="°C" style={{ width: 150 }} />
            </Flex>
        </Flex>
    );
};

