import { useState } from 'react';
import { Flex, Input, Typography } from 'antd';
import { EnvironmentOutlined, LockOutlined, SearchOutlined } from '@ant-design/icons';

const { Text } = Typography;

export const InputDemo = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                <Input style={{ width: 200 }} placeholder="Space or asset name" />
                <Input style={{ width: 200 }} allowClear defaultValue="Room 204" />
                <Input
                    style={{ width: 200 }}
                    prefix={<EnvironmentOutlined />}
                    placeholder="Building A, Floor 2"
                />
                <Input
                    style={{ width: 160 }}
                    suffix={<Text type="secondary">°C</Text>}
                    defaultValue="21.5"
                />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Input.Search
                    style={{ width: 260 }}
                    allowClear
                    enterButton
                    placeholder="Search devices in North Campus"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    onSearch={(value) => setSearchQuery(value.trim())}
                />
                <Input.Password
                    style={{ width: 220 }}
                    prefix={<LockOutlined />}
                    defaultValue="workplace-panel"
                    placeholder="Panel passcode"
                />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Input size="large" style={{ width: 180 }} prefix={<SearchOutlined />} placeholder="Large (48px)" />
                <Input style={{ width: 180 }} prefix={<SearchOutlined />} placeholder="Default (40px)" />
                <Input size="small" style={{ width: 180 }} prefix={<SearchOutlined />} placeholder="Small (32px, 12px)" />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Input variant="outlined" style={{ width: 170 }} defaultValue="Outlined" />
                <Input variant="filled" style={{ width: 170 }} defaultValue="Filled" />
                <Input variant="borderless" style={{ width: 170 }} defaultValue="Borderless" />
                <Input status="error" style={{ width: 170 }} defaultValue="Air Sensor 01" />
                <Input status="warning" style={{ width: 170 }} defaultValue="Threshold near limit" />
            </Flex>

            <Input.TextArea
                autoSize={{ minRows: 2, maxRows: 5 }}
                showCount
                maxLength={160}
                defaultValue="Inspect HVAC damper actuator in Building A, Floor 2, Room 204 during off-peak hours."
                placeholder="Maintenance notes"
            />
        </Flex>
    );
};

