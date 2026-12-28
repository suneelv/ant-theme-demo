import { useState } from 'react';
import { Button, Drawer, Flex, Input, Typography, theme } from 'antd';

const { Text } = Typography;

type DrawerWidth = 'default' | 'large';

export const DrawerDemo = () => {
    const { token } = theme.useToken();
    const [activeSize, setActiveSize] = useState<DrawerWidth | null>(null);
    const [threshold, setThreshold] = useState('800 ppm');
    const [savedThreshold, setSavedThreshold] = useState('800 ppm');

    const openDrawer = (size: DrawerWidth) => {
        setThreshold(savedThreshold);
        setActiveSize(size);
    };

    const closeDrawer = () => {
        setThreshold(savedThreshold);
        setActiveSize(null);
    };

    return (
        <Flex vertical gap={token.marginSM}>
            <Flex gap={token.marginXS} wrap align="center">
                <Button onClick={() => openDrawer('default')}>Open default drawer</Button>
                <Button type="primary" onClick={() => openDrawer('large')}>
                    Open large inspector
                </Button>
                <Text type="secondary">Room 204 CO2 limit: {savedThreshold}</Text>
            </Flex>

            <Drawer
                open={activeSize !== null}
                placement="right"
                size={activeSize ?? 'default'}
                destroyOnHidden
                title="Air Sensor 01 · Room 204"
                onClose={closeDrawer}
                extra={
                    <Button size="small" onClick={() => setThreshold('800 ppm')}>
                        Reset default
                    </Button>
                }
                footer={
                    <Flex justify="flex-end" gap={token.marginXS}>
                        <Button onClick={closeDrawer}>Cancel</Button>
                        <Button
                            type="primary"
                            onClick={() => {
                                const next = threshold.trim() || '800 ppm';
                                setSavedThreshold(next);
                                setThreshold(next);
                                setActiveSize(null);
                            }}
                        >
                            Save
                        </Button>
                    </Flex>
                }
            >
                <Flex vertical gap={token.marginSM}>
                    <Text type="secondary">Location: North Campus / Building A / Floor 2 / Room 204</Text>
                    <Flex vertical gap={token.marginXXS}>
                        <Text strong>CO2 alert threshold</Text>
                        <Input
                            value={threshold}
                            onChange={(event) => setThreshold(event.target.value)}
                            placeholder="e.g. 800 ppm"
                        />
                    </Flex>
                </Flex>
            </Drawer>
        </Flex>
    );
};

