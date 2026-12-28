import { useState, type MouseEvent } from 'react';
import { Breadcrumb, Flex, Tag, Typography, theme } from 'antd';
import { BankOutlined, EnvironmentOutlined, HomeOutlined } from '@ant-design/icons';

const { Text } = Typography;

const FLOOR_MENU_ITEMS = [
    { key: 'Floor 1', label: 'Floor 1' },
    { key: 'Floor 2', label: 'Floor 2' },
    { key: 'Floor 3', label: 'Floor 3' },
];

const OVERFLOW_MENU_ITEMS = [
    { key: 'Building A', label: 'Building A' },
    { key: 'Floor 2', label: 'Floor 2' },
];

export const BreadcrumbDemo = () => {
    const { token } = theme.useToken();
    const [activeFloor, setActiveFloor] = useState('Floor 2');
    const [activeView, setActiveView] = useState('North Campus / Building A / Floor 2 / Room 204');

    const selectCrumb = (path: string) => (event: MouseEvent) => {
        event.preventDefault();
        setActiveView(path);
    };

    return (
        <Flex vertical gap={token.marginMD}>
            <Breadcrumb
                items={[
                    { title: <HomeOutlined />, onClick: () => setActiveView('North Campus') },
                    {
                        title: (
                            <span>
                                <BankOutlined /> North Campus
                            </span>
                        ),
                        href: '#north-campus',
                        onClick: selectCrumb('North Campus'),
                    },
                    { title: 'Building A', href: '#building-a', onClick: selectCrumb('North Campus / Building A') },
                    {
                        title: activeFloor,
                        menu: {
                            items: FLOOR_MENU_ITEMS,
                            selectedKeys: [activeFloor],
                            onClick: ({ key }) => {
                                setActiveFloor(key);
                                setActiveView(`North Campus / Building A / ${key} / Room 204`);
                            },
                        },
                    },
                    {
                        title: (
                            <span>
                                <EnvironmentOutlined /> Room 204
                            </span>
                        ),
                    },
                ]}
            />

            <Breadcrumb
                items={[
                    { title: <HomeOutlined /> },
                    { title: 'North Campus' },
                    {
                        title: '...',
                        menu: {
                            items: OVERFLOW_MENU_ITEMS,
                            onClick: ({ key }) => setActiveView(`North Campus / ${key}`),
                        },
                    },
                    { title: 'Room 204' },
                    { title: 'Air Sensor 01' },
                ]}
            />

            <Flex align="center" gap={token.marginXS}>
                <Text type="secondary">Selected path:</Text>
                <Tag color="processing" variant="filled" style={{ marginInlineEnd: 0 }}>
                    {activeView}
                </Tag>
            </Flex>
        </Flex>
    );
};

