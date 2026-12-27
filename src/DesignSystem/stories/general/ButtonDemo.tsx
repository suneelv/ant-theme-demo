import { useEffect, useRef, useState } from 'react';
import { Button, Flex, Typography, theme } from 'antd';
import { DeleteOutlined, DownloadOutlined, EditOutlined, PlusOutlined, SyncOutlined } from '@ant-design/icons';

const { Text } = Typography;

const SIZES: readonly { size: 'large' | 'middle' | 'small'; label: string }[] = [
    { size: 'large', label: 'Large (48px · 18px icon)' },
    { size: 'middle', label: 'Default (40px · 16px icon)' },
    { size: 'small', label: 'Small (32px · 14px icon)' },
];

export const ButtonDemo = () => {
    const { token } = theme.useToken();
    const [syncing, setSyncing] = useState(false);
    const timerRef = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const triggerSync = () => {
        setSyncing(true);
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setSyncing(false), 900);
    };

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex gap={token.marginXS} wrap align="center">
                <Button type="primary">Assign Room 204</Button>
                <Button>Floor 2 map</Button>
                <Button type="dashed">Add sensor</Button>
                <Button type="text">Reset view</Button>
                <Button type="link" href="#north-campus" onClick={(event) => event.preventDefault()}>
                    North Campus directory
                </Button>
            </Flex>

            <Flex gap={token.marginXS} wrap align="center">
                <Button color="primary" variant="solid">
                    Solid
                </Button>
                <Button color="primary" variant="outlined">
                    Outlined
                </Button>
                <Button color="primary" variant="filled">
                    Filled
                </Button>
                <Button type="primary" danger>
                    Decommission
                </Button>
                <Button color="danger" variant="outlined">
                    Clear alerts
                </Button>
                <Button color="danger" variant="filled" icon={<DeleteOutlined />}>
                    Remove
                </Button>
            </Flex>

            <Flex vertical gap={token.marginXS}>
                {SIZES.map(({ size, label }) => (
                    <Flex key={size} gap={token.marginXS} wrap align="center">
                        <Button size={size} type="primary">
                            {label}
                        </Button>
                        <Button size={size} icon={<DownloadOutlined />}>
                            Export
                        </Button>
                        <Button size={size} type="primary" icon={<PlusOutlined />} aria-label={`Add (${size})`} />
                        <Button size={size} icon={<EditOutlined />} aria-label={`Edit (${size})`} />
                    </Flex>
                ))}
            </Flex>

            <Flex gap={token.marginXS} wrap align="center">
                <Button type="primary" icon={<SyncOutlined />} loading={syncing} onClick={triggerSync}>
                    {syncing ? 'Polling Air Sensor 01' : 'Poll Air Sensor 01'}
                </Button>
                <Button loading>Calibrating</Button>
                <Text type="secondary">Click Poll Air Sensor 01 to preview the interactive loading state.</Text>
            </Flex>
        </Flex>
    );
};

