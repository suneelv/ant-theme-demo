import { useState } from 'react';
import { Flex, Tag, Typography } from 'antd';
import {
    CheckCircleOutlined,
    CloseCircleOutlined,
    ExclamationCircleOutlined,
    SyncOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

const INITIAL_ZONE_TAGS = ['North Campus', 'Building A', 'Floor 2', 'Room 204'];
const SUBSYSTEM_FILTERS = ['HVAC', 'Air Quality', 'Lighting', 'Occupancy'];

export const TagDemo = () => {
    const [zones, setZones] = useState<string[]>(INITIAL_ZONE_TAGS);
    const [activeFilters, setActiveFilters] = useState<string[]>(['HVAC', 'Air Quality']);

    const toggleFilter = (filter: string, checked: boolean) => {
        setActiveFilters((prev) => (checked ? [...prev, filter] : prev.filter((item) => item !== filter)));
    };

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={8} align="center">
                <Tag>Outlined default</Tag>
                <Tag variant="filled" color="processing">
                    Filled variant
                </Tag>
                <Tag variant="solid" color="success">
                    Solid variant
                </Tag>
            </Flex>

            <Flex wrap gap={8} align="center">
                <Tag icon={<CheckCircleOutlined />} color="success">
                    Nominal
                </Tag>
                <Tag icon={<SyncOutlined spin />} color="processing">
                    Calibrating
                </Tag>
                <Tag icon={<ExclamationCircleOutlined />} color="warning">
                    High CO₂
                </Tag>
                <Tag icon={<CloseCircleOutlined />} color="error">
                    Sensor offline
                </Tag>
            </Flex>

            <Flex wrap gap={8} align="center">
                <Text type="secondary">Active scopes:</Text>
                {zones.map((zone) => (
                    <Tag
                        key={zone}
                        closable
                        onClose={(event) => {
                            event.preventDefault();
                            setZones((prev) => prev.filter((item) => item !== zone));
                        }}
                    >
                        {zone}
                    </Tag>
                ))}
            </Flex>

            <Flex wrap gap={8} align="center">
                <Text type="secondary">Filter layers:</Text>
                {SUBSYSTEM_FILTERS.map((filter) => (
                    <Tag.CheckableTag
                        key={filter}
                        checked={activeFilters.includes(filter)}
                        onChange={(checked) => toggleFilter(filter, checked)}
                    >
                        {filter}
                    </Tag.CheckableTag>
                ))}
            </Flex>
        </Flex>
    );
};

