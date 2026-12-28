import { useState } from 'react';
import { Button, Flex, Tag, Typography, theme } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';

const { Text } = Typography;

const ZONES: readonly string[] = ['North Campus', 'Building A', 'Floor 2', 'Room 204', 'Air Sensor 01'];

export const FlexDemo = () => {
    const { token } = theme.useToken();
    const [activeZone, setActiveZone] = useState<string>('Room 204');

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex
                justify="space-between"
                align="center"
                wrap
                gap={token.marginSM}
                style={{
                    padding: token.paddingSM,
                    borderRadius: token.borderRadiusLG,
                    border: `1px solid ${token.colorBorderSecondary}`,
                    background: token.colorBgContainer,
                }}
            >
                <Flex vertical gap={2}>
                    <Text strong>Environmental toolbar</Text>
                    <Text type="secondary">Active scope: {activeZone}</Text>
                </Flex>
                <Flex gap={token.marginXS} align="center">
                    <Button icon={<ReloadOutlined />} onClick={() => setActiveZone('North Campus')}>
                        Reset scope
                    </Button>
                    <Button type="primary" icon={<PlusOutlined />}>
                        Add zone
                    </Button>
                </Flex>
            </Flex>

            <Flex gap={token.marginXS} wrap align="center">
                <Text type="secondary">Filter scope:</Text>
                {ZONES.map((zone) => {
                    const selected = zone === activeZone;

                    return (
                        <Tag
                            key={zone}
                            color={selected ? 'processing' : undefined}
                            variant={selected ? 'filled' : 'outlined'}
                            style={{ cursor: 'pointer', marginInlineEnd: 0 }}
                            onClick={() => setActiveZone(zone)}
                        >
                            {zone}
                        </Tag>
                    );
                })}
            </Flex>
        </Flex>
    );
};

