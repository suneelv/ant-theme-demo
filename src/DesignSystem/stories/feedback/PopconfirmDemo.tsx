import { useState } from 'react';
import { Button, Flex, Popconfirm, Tag, Typography, theme } from 'antd';
import { DeleteOutlined, ReloadOutlined } from '@ant-design/icons';

const { Text } = Typography;

const INITIAL_SENSORS: readonly { id: string; label: string; room: string }[] = [
    { id: 'as-01', label: 'Air Sensor 01', room: 'North Campus · Building A · Floor 2 · Room 204' },
    { id: 'as-02', label: 'Air Sensor 02', room: 'North Campus · Building A · Floor 2 · Room 208' },
];

export const PopconfirmDemo = () => {
    const { token } = theme.useToken();
    const [sensors, setSensors] = useState([...INITIAL_SENSORS]);

    return (
        <Flex vertical gap={token.marginSM}>
            {sensors.map((sensor) => (
                <Flex
                    key={sensor.id}
                    justify="space-between"
                    align="center"
                    wrap
                    gap={token.marginSM}
                    style={{
                        padding: token.paddingSM,
                        borderRadius: token.borderRadiusLG,
                        border: `1px solid ${token.colorBorderSecondary}`,
                    }}
                >
                    <Flex vertical gap={2}>
                        <Text strong>{sensor.label}</Text>
                        <Text type="secondary">{sensor.room}</Text>
                    </Flex>

                    <Popconfirm
                        title={`Remove ${sensor.label}?`}
                        description="Live environmental polling for this room stops immediately."
                        okText="Remove"
                        cancelText="Keep"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => setSensors((prev) => prev.filter((item) => item.id !== sensor.id))}
                    >
                        <Button danger icon={<DeleteOutlined />}>
                            Remove
                        </Button>
                    </Popconfirm>
                </Flex>
            ))}

            {sensors.length < INITIAL_SENSORS.length && (
                <Flex align="center" gap={token.marginXS}>
                    <Tag color="warning" variant="filled" style={{ marginInlineEnd: 0 }}>
                        {INITIAL_SENSORS.length - sensors.length} removed
                    </Tag>
                    <Button size="small" icon={<ReloadOutlined />} onClick={() => setSensors([...INITIAL_SENSORS])}>
                        Restore sensors
                    </Button>
                </Flex>
            )}
        </Flex>
    );
};

