import { useState } from 'react';
import { Flex, Spin, Switch, Typography, theme } from 'antd';

const { Text } = Typography;

export const SpinDemo = () => {
    const { token } = theme.useToken();
    const [spinning, setSpinning] = useState(true);

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex gap={token.marginLG} align="center" wrap>
                <Spin size="small" />
                <Spin />
                <Spin size="large" />
                <Flex align="center" gap={token.marginXS}>
                    <Switch checked={spinning} onChange={setSpinning} />
                    <Text type="secondary">{spinning ? 'Mask active' : 'Mask idle'}</Text>
                </Flex>
            </Flex>

            <Spin spinning={spinning} description="Polling Air Sensor 01 in Room 204...">
                <Flex
                    vertical
                    gap={token.marginXXS}
                    style={{
                        padding: token.paddingMD,
                        borderRadius: token.borderRadiusLG,
                        border: `1px solid ${token.colorBorderSecondary}`,
                        background: token.colorBgContainer,
                    }}
                >
                    <Text strong>North Campus · Building A · Floor 2 · Room 204</Text>
                    <Text type="secondary">Air Sensor 01 · 21.4 °C · 44% RH · 412 ppm CO2</Text>
                </Flex>
            </Spin>
        </Flex>
    );
};

