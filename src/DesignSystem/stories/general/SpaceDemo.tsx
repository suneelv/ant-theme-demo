import { useState } from 'react';
import { Button, Input, Space, Typography } from 'antd';
import { EnvironmentOutlined, SearchOutlined } from '@ant-design/icons';

const { Text } = Typography;

const FLOORS: readonly string[] = ['Floor 1', 'Floor 2', 'Floor 3'];

export const SpaceDemo = () => {
    const [roomQuery, setRoomQuery] = useState('Room 204');
    const [selectedFloor, setSelectedFloor] = useState<string>('Floor 2');
    const [locatedPath, setLocatedPath] = useState('North Campus / Building A / Floor 2 / Room 204');

    const handleLocate = () => {
        const target = roomQuery.trim() || 'Room 204';
        setLocatedPath(`North Campus / Building A / ${selectedFloor} / ${target}`);
    };

    return (
        <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
            <Space wrap>
                <Button type="primary" icon={<EnvironmentOutlined />}>
                    North Campus
                </Button>
                <Button>Building A</Button>
                <Button>Air Sensor 01</Button>
            </Space>

            <Space.Compact style={{ width: '100%', maxWidth: 500 }}>
                <Space.Addon>Building A /</Space.Addon>
                <Input
                    value={roomQuery}
                    onChange={(event) => setRoomQuery(event.target.value)}
                    placeholder="Enter room or sensor"
                />
                <Button type="primary" icon={<SearchOutlined />} onClick={handleLocate}>
                    Locate
                </Button>
            </Space.Compact>

            <Space wrap align="center">
                <Space.Compact>
                    {FLOORS.map((floor) => (
                        <Button
                            key={floor}
                            type={selectedFloor === floor ? 'primary' : 'default'}
                            onClick={() => setSelectedFloor(floor)}
                        >
                            {floor}
                        </Button>
                    ))}
                </Space.Compact>
                <Text type="secondary">{locatedPath}</Text>
            </Space>
        </Space>
    );
};

