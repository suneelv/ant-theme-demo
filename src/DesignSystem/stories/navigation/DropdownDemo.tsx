import { useState } from 'react';
import { Button, Dropdown, Flex, Space, Typography, theme } from 'antd';
import type { MenuProps } from 'antd';
import {
    DeleteOutlined,
    DownOutlined,
    EllipsisOutlined,
    ExportOutlined,
    FilterOutlined,
    MoreOutlined,
    SyncOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

const FILTER_ITEMS: NonNullable<MenuProps['items']> = [
    { key: 'North Campus', label: 'North Campus (all floors)' },
    { key: 'Building A · Floor 2', label: 'Building A · Floor 2' },
    { key: 'Room 204', label: 'Room 204 only' },
];

export const DropdownDemo = () => {
    const { token } = theme.useToken();
    const [selectedScope, setSelectedScope] = useState('Building A · Floor 2');
    const [lastAction, setLastAction] = useState('Monitoring Air Sensor 01');

    const actionItems: MenuProps['items'] = [
        { key: 'Calibrate Air Sensor 01', label: 'Calibrate sensor', icon: <SyncOutlined /> },
        { key: 'Export Room 204 telemetry', label: 'Export CSV', icon: <ExportOutlined /> },
        { type: 'divider' },
        { key: 'Decommission Air Sensor 01', label: 'Decommission sensor', icon: <DeleteOutlined />, danger: true },
    ];

    const actionMenu: MenuProps = {
        items: actionItems,
        onClick: ({ key }) => setLastAction(key),
    };

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex gap={token.marginSM} wrap align="center">
                <Dropdown menu={actionMenu} trigger={['click']}>
                    <Button>
                        Sensor actions <DownOutlined />
                    </Button>
                </Dropdown>

                <Space.Compact>
                    <Button type="primary" onClick={() => setLastAction('Polled Air Sensor 01')}>
                        Poll Air Sensor 01
                    </Button>
                    <Dropdown menu={actionMenu} trigger={['click']} placement="bottomRight">
                        <Button type="primary" icon={<DownOutlined />} aria-label="More sensor actions" />
                    </Dropdown>
                </Space.Compact>

                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: FILTER_ITEMS,
                        selectable: true,
                        selectedKeys: [selectedScope],
                        onClick: ({ key }) => setSelectedScope(key),
                    }}
                >
                    <Button icon={<FilterOutlined />}>{selectedScope}</Button>
                </Dropdown>

                <Dropdown menu={actionMenu} trigger={['click']}>
                    <Button type="text" icon={<MoreOutlined />} aria-label="Row actions" />
                </Dropdown>

                <Dropdown menu={actionMenu} trigger={['click']}>
                    <Button icon={<EllipsisOutlined />} aria-label="More options" />
                </Dropdown>
            </Flex>

            <Text type="secondary">
                Scope: <Text strong>{selectedScope}</Text> · Last action: <Text strong>{lastAction}</Text>
            </Text>
        </Flex>
    );
};

