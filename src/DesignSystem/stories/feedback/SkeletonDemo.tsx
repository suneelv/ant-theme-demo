import { useState } from 'react';
import { Avatar, Button, Flex, Skeleton, Switch, Tag, Typography, theme } from 'antd';
import { EnvironmentOutlined } from '@ant-design/icons';

const { Paragraph, Text } = Typography;

export const SkeletonDemo = () => {
    const { token } = theme.useToken();
    const [loading, setLoading] = useState(true);

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex align="center" gap={token.marginXS}>
                <Switch checked={loading} onChange={setLoading} />
                <Text type="secondary">{loading ? 'Showing loading placeholders' : 'Showing loaded telemetry'}</Text>
            </Flex>

            {loading ? (
                <Flex gap={token.marginSM} wrap align="center">
                    <Skeleton.Avatar active />
                    <Skeleton.Input active style={{ width: 200 }} />
                    <Skeleton.Button active />
                </Flex>
            ) : (
                <Flex gap={token.marginSM} wrap align="center">
                    <Avatar icon={<EnvironmentOutlined />} />
                    <Text strong>North Campus · Building A · Room 204</Text>
                    <Button size="small" type="primary">
                        Poll Air Sensor 01
                    </Button>
                </Flex>
            )}

            <Skeleton active loading={loading} avatar paragraph={{ rows: 2 }}>
                <Flex vertical gap={token.marginXXS}>
                    <Flex align="center" gap={token.marginXS}>
                        <Text strong>Air Sensor 01</Text>
                        <Tag color="success" variant="filled" style={{ marginInlineEnd: 0 }}>
                            21.4 °C · 412 ppm CO2
                        </Tag>
                    </Flex>
                    <Paragraph type="secondary" style={{ marginBottom: 0 }}>
                        Floor 2 ventilation operating within target comfort range across Room 204.
                    </Paragraph>
                </Flex>
            </Skeleton>
        </Flex>
    );
};

