import { Collapse, Flex, Tag, Typography } from 'antd';
import type { CollapseProps } from 'antd';

const { Text } = Typography;

const ZONE_PANELS: CollapseProps['items'] = [
    {
        key: 'hvac',
        label: 'HVAC Setpoints · Building A, Floor 2',
        extra: <Tag color="success">Active</Tag>,
        children: (
            <Text>
                Occupied cooling setpoint is 22.0 °C and heating setpoint is 20.5 °C across Room 204 and adjacent bays.
            </Text>
        ),
    },
    {
        key: 'iaq',
        label: 'Indoor Air Quality · Air Sensor 01',
        extra: <Tag color="processing">520 ppm</Tag>,
        children: (
            <Text>
                Demand-controlled ventilation boosts fresh air intake automatically when CO₂ exceeds 850 ppm.
            </Text>
        ),
    },
    {
        key: 'after-hours',
        label: 'After-Hours Setback Schedule',
        children: (
            <Text>
                Night setback begins at 19:30 Monday through Friday and holds 17.5 °C minimum through weekend hours.
            </Text>
        ),
    },
];

export const CollapseDemo = () => (
    <Flex vertical gap={16}>
        <Collapse defaultActiveKey={['hvac']} items={ZONE_PANELS} />

        <Collapse accordion expandIconPlacement="end" defaultActiveKey={['iaq']} items={ZONE_PANELS} />

        <Collapse ghost expandIconPlacement="end" defaultActiveKey={['hvac']} items={ZONE_PANELS} />
    </Flex>
);

