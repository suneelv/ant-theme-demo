import { useState } from 'react';
import { Button, Flex, QRCode, Typography, theme } from 'antd';
import type { QRCodeProps } from 'antd';

const { Text } = Typography;

const CHECK_IN_URL = 'https://workplace.example.com/check-in/north-campus/building-a/floor-2/room-204';

export const QRCodeDemo = () => {
    const { token } = theme.useToken();
    const [passStatus, setPassStatus] = useState<NonNullable<QRCodeProps['status']>>('expired');

    return (
        <Flex wrap gap={24} align="flex-start">
            <Flex vertical align="center" gap={8}>
                <QRCode value={CHECK_IN_URL} size={140} />
                <Text type="secondary">Room 204 check-in</Text>
            </Flex>

            <Flex vertical align="center" gap={8}>
                <QRCode value={CHECK_IN_URL} size={140} color={token.colorPrimary} />
                <Text type="secondary">Primary theme color</Text>
            </Flex>

            <Flex vertical align="center" gap={8}>
                <QRCode value={CHECK_IN_URL} size={140} status="loading" />
                <Text type="secondary">Generating token</Text>
            </Flex>

            <Flex vertical align="center" gap={8}>
                <QRCode
                    value={CHECK_IN_URL}
                    size={140}
                    status={passStatus}
                    onRefresh={() => setPassStatus('active')}
                />
                {passStatus === 'active' ? (
                    <Button size="small" onClick={() => setPassStatus('expired')}>
                        Simulate expiry
                    </Button>
                ) : (
                    <Text type="secondary">Expired visitor pass</Text>
                )}
            </Flex>
        </Flex>
    );
};

