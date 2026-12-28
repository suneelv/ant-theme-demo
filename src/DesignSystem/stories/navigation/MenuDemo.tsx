import { useState } from 'react';
import { Button, Flex, Menu, Typography, theme } from 'antd';
import type { MenuProps } from 'antd';
import { BankOutlined, DashboardOutlined, EnvironmentOutlined, MenuFoldOutlined, MenuUnfoldOutlined, SettingOutlined } from '@ant-design/icons';

const { Text } = Typography;

const HORIZONTAL_ITEMS: MenuProps['items'] = [
    { key: 'north-campus', label: 'North Campus', icon: <BankOutlined /> },
    { key: 'telemetry', label: 'Telemetry', icon: <DashboardOutlined /> },
    { key: 'schedules', label: 'HVAC schedules', icon: <SettingOutlined /> },
];

const INLINE_ITEMS: MenuProps['items'] = [
    { key: 'overview', label: 'Campus overview', icon: <DashboardOutlined /> },
    {
        key: 'building-a',
        label: 'Building A',
        icon: <BankOutlined />,
        children: [
            {
                key: 'floor-2',
                label: 'Floor 2',
                children: [
                    { key: 'room-204', label: 'Room 204' },
                    { key: 'room-208', label: 'Room 208' },
                ],
            },
        ],
    },
    { type: 'divider' },
    {
        key: 'devices-group',
        type: 'group',
        label: 'Field devices',
        children: [
            { key: 'air-sensor-01', label: 'Air Sensor 01', icon: <EnvironmentOutlined /> },
            { key: 'calibration', label: 'Calibration rules', icon: <SettingOutlined /> },
        ],
    },
];

export const MenuDemo = () => {
    const { token } = theme.useToken();
    const [topNav, setTopNav] = useState('north-campus');
    const [sideNav, setSideNav] = useState('room-204');
    const [collapsed, setCollapsed] = useState(false);

    return (
        <Flex vertical gap={token.marginMD}>
            <Menu mode="horizontal" selectedKeys={[topNav]} items={HORIZONTAL_ITEMS} onClick={({ key }) => setTopNav(key)} />

            <Flex gap={token.marginSM} align="center" wrap>
                <Button
                    size="small"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onClick={() => setCollapsed((prev) => !prev)}
                >
                    {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                </Button>
                <Text type="secondary">
                    Active route: <Text strong>{topNav}</Text> / <Text strong>{sideNav}</Text>
                </Text>
            </Flex>

            <div
                style={{
                    width: collapsed ? 80 : 256,
                    border: `1px solid ${token.colorBorderSecondary}`,
                    borderRadius: token.borderRadiusLG,
                    overflow: 'hidden',
                }}
            >
                <Menu
                    mode="inline"
                    inlineCollapsed={collapsed}
                    selectedKeys={[sideNav]}
                    defaultOpenKeys={['building-a', 'floor-2']}
                    items={INLINE_ITEMS}
                    onClick={({ key }) => setSideNav(key)}
                    style={{ borderInlineEnd: 0 }}
                />
            </div>
        </Flex>
    );
};

