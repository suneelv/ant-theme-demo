import { useState } from 'react';
import { Button, Flex, Progress, Space, Typography, theme } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';

const { Text } = Typography;

export const ProgressDemo = () => {
    const { token } = theme.useToken();
    const [percent, setPercent] = useState(68);

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex vertical gap={token.marginXS}>
                <Flex justify="space-between" align="center" wrap gap={token.marginXS}>
                    <Text strong>North Campus · Floor 2 firmware rollout</Text>
                    <Space.Compact size="small">
                        <Button
                            icon={<MinusOutlined />}
                            aria-label="Decrease progress"
                            onClick={() => setPercent((prev) => Math.max(0, prev - 10))}
                        />
                        <Button
                            icon={<PlusOutlined />}
                            aria-label="Increase progress"
                            onClick={() => setPercent((prev) => Math.min(100, prev + 10))}
                        />
                    </Space.Compact>
                </Flex>
                <Progress percent={percent} status={percent === 100 ? 'success' : 'active'} />
                <Progress percent={100} status="success" />
                <Progress percent={42} status="exception" />
                <Progress percent={84} size="small" />
            </Flex>

            <Flex gap={token.marginLG} wrap align="center">
                <Progress type="circle" percent={percent} size={84} />
                <Progress type="circle" percent={100} status="success" size={84} />
                <Progress type="circle" percent={35} status="exception" size={84} />
                <Text type="secondary">Building A · Room 204 · Air Sensor 01 health checks</Text>
            </Flex>
        </Flex>
    );
};

