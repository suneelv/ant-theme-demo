import { useState } from 'react';
import { Button, Flex, Layout, Menu, Tag, Typography, theme } from 'antd';
import type { MenuProps } from 'antd';
import { BankOutlined, DashboardOutlined, EnvironmentOutlined, MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Text, Title } = Typography;

const SIDER_ITEMS: MenuProps['items'] = [
    { key: 'Room 204', label: 'Room 204', icon: <EnvironmentOutlined /> },
    { key: 'Floor 2', label: 'Floor 2', icon: <DashboardOutlined /> },
    { key: 'Building A', label: 'Building A', icon: <BankOutlined /> },
];

export const LayoutDemo = () => {
    const { token } = theme.useToken();
    const [collapsed, setCollapsed] = useState(false);
    const [selectedZone, setSelectedZone] = useState('Room 204');

    return (
        <div
            style={{
                border: `1px solid ${token.colorBorderSecondary}`,
                borderRadius: token.borderRadiusLG,
                overflow: 'hidden',
            }}
        >
            <Layout>
                <Header
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingInline: token.paddingSM,
                        borderBottom: `1px solid ${token.colorSplit}`,
                    }}
                >
                    <Flex align="center" gap={token.marginXS}>
                        <Button
                            type="text"
                            size="small"
                            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            onClick={() => setCollapsed((prev) => !prev)}
                            aria-label="Toggle navigation sidebar"
                        />
                        <Text strong>North Campus Console</Text>
                    </Flex>
                    <Tag color="success" variant="filled" style={{ marginInlineEnd: 0 }}>
                        Air Sensor 01 online
                    </Tag>
                </Header>
                <Layout style={{ minHeight: 200 }}>
                    <Sider
                        theme="light"
                        width={180}
                        collapsedWidth={64}
                        collapsed={collapsed}
                        style={{ borderInlineEnd: `1px solid ${token.colorSplit}` }}
                    >
                        <Menu
                            mode="inline"
                            selectedKeys={[selectedZone]}
                            items={SIDER_ITEMS}
                            onClick={({ key }) => setSelectedZone(key)}
                            style={{ borderInlineEnd: 0 }}
                        />
                    </Sider>
                    <Content style={{ padding: token.paddingMD }}>
                        <Flex vertical gap={token.marginXS}>
                            <Title level={5} style={{ margin: 0 }}>
                                {selectedZone} · North Campus
                            </Title>
                            <Text type="secondary">
                                Building A · Floor 2 · Air Sensor 01 reporting 21.4 °C and 412 ppm CO2.
                            </Text>
                        </Flex>
                    </Content>
                </Layout>
            </Layout>
        </div>
    );
};

