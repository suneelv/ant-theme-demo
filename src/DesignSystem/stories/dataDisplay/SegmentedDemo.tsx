import { useState } from 'react';
import { Flex, Segmented, Tag } from 'antd';
import { AppstoreOutlined, BarsOutlined, EnvironmentOutlined } from '@ant-design/icons';

export const SegmentedDemo = () => {
    const [viewMode, setViewMode] = useState<string>('floorplan');

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <Segmented<string>
                    value={viewMode}
                    onChange={setViewMode}
                    options={[
                        { value: 'floorplan', label: 'Floorplan', icon: <EnvironmentOutlined /> },
                        { value: 'cards', label: 'Grid', icon: <AppstoreOutlined /> },
                        { value: 'table', label: 'List', icon: <BarsOutlined /> },
                    ]}
                />
                <Segmented<string>
                    value={viewMode}
                    onChange={setViewMode}
                    options={[
                        { value: 'floorplan', icon: <EnvironmentOutlined /> },
                        { value: 'cards', icon: <AppstoreOutlined /> },
                        { value: 'table', icon: <BarsOutlined /> },
                    ]}
                />
                <Tag color="processing">Active view: {viewMode}</Tag>
            </Flex>

            <Flex wrap gap={12} align="center">
                <Segmented size="large" options={['Floor 1', 'Floor 2', 'Floor 3']} defaultValue="Floor 2" />
                <Segmented options={['Floor 1', 'Floor 2', 'Floor 3']} defaultValue="Floor 2" />
                <Segmented size="small" options={['Floor 1', 'Floor 2', 'Floor 3']} defaultValue="Floor 2" />
            </Flex>

            <Segmented block options={['North Campus', 'Building A', 'Building B', 'South Wing']} defaultValue="Building A" />
        </Flex>
    );
};

