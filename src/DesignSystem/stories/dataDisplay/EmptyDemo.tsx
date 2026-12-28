import { useState } from 'react';
import { Button, Card, Empty, Flex, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

export const EmptyDemo = () => {
    const [provisioned, setProvisioned] = useState(false);

    return (
        <Flex wrap gap={16} align="stretch">
            <Card size="small" title="Default empty state" style={{ width: 260 }}>
                <Empty />
            </Card>

            <Card size="small" title="Compact simple image" style={{ width: 260 }}>
                <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="No active alerts on Floor 2"
                />
            </Card>

            <Card size="small" title="Room 204 sensors" style={{ width: 300 }}>
                {provisioned ? (
                    <Flex vertical gap={12} align="flex-start">
                        <Tag color="success">Air Sensor 01 · Provisioned</Tag>
                        <Button size="small" onClick={() => setProvisioned(false)}>
                            Clear sensor
                        </Button>
                    </Flex>
                ) : (
                    <Empty
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                        description="No sensors assigned to Building A, Floor 2, Room 204"
                    >
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            onClick={() => setProvisioned(true)}
                        >
                            Assign Air Sensor 01
                        </Button>
                    </Empty>
                )}
            </Card>
        </Flex>
    );
};

