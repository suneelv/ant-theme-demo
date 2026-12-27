import { useState } from 'react';
import { Flex, Switch, Typography } from 'antd';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';

const { Text } = Typography;

export const SwitchDemo = () => {
    const [ventilationOn, setVentilationOn] = useState(true);
    const [compactAlertOn, setCompactAlertOn] = useState(true);

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={16} align="center">
                <Flex gap={8} align="center">
                    <Switch checked={ventilationOn} onChange={setVentilationOn} />
                    <Text>Room 204 ventilation ({ventilationOn ? 'Active' : 'Idle'})</Text>
                </Flex>
                <Flex gap={8} align="center">
                    <Switch size="small" checked={compactAlertOn} onChange={setCompactAlertOn} />
                    <Text type="secondary">Small 28×16px row toggle</Text>
                </Flex>
            </Flex>

            <Flex wrap gap={16} align="center">
                <Switch checkedChildren="Auto" unCheckedChildren="Manual" defaultChecked />
                <Switch
                    checkedChildren={<CheckOutlined />}
                    unCheckedChildren={<CloseOutlined />}
                    defaultChecked
                />
                <Switch loading defaultChecked />
                <Switch size="small" loading />
            </Flex>

            <Flex wrap gap={16} align="center">
                <Switch disabled defaultChecked />
                <Switch disabled />
                <Switch size="small" disabled defaultChecked />
            </Flex>
        </Flex>
    );
};

