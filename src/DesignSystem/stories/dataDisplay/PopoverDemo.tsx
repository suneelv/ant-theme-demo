import { useState } from 'react';
import { Badge, Button, Checkbox, Divider, Flex, Popover, Tag, Typography } from 'antd';
import { InfoCircleOutlined, SettingOutlined } from '@ant-design/icons';

const { Text } = Typography;

const ALL_COLUMNS = ['Temperature', 'CO₂ (ppm)', 'Humidity', 'Occupancy'];

export const PopoverDemo = () => {
    const [open, setOpen] = useState(false);
    const [visibleColumns, setVisibleColumns] = useState<string[]>(['Temperature', 'CO₂ (ppm)', 'Occupancy']);

    const columnSettingsContent = (
        <Flex vertical gap={10} style={{ width: 210 }}>
            <Checkbox.Group<string>
                options={ALL_COLUMNS}
                value={visibleColumns}
                onChange={setVisibleColumns}
                style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
            />
            <Divider style={{ margin: '4px 0' }} />
            <Flex justify="space-between" align="center">
                <Button type="link" size="small" onClick={() => setVisibleColumns(ALL_COLUMNS)}>
                    Reset all
                </Button>
                <Button type="primary" size="small" onClick={() => setOpen(false)}>
                    Done
                </Button>
            </Flex>
        </Flex>
    );

    const roomSummaryContent = (
        <Flex vertical gap={4} style={{ width: 220 }}>
            <Badge status="success" text="Air Sensor 01 · Online" />
            <Text type="secondary">North Campus · Building A · Floor 2</Text>
            <Text>21.4 °C · 44% RH · 520 ppm CO₂</Text>
        </Flex>
    );

    return (
        <Flex wrap gap={12} align="center">
            <Popover
                title="Visible telemetry columns"
                trigger="click"
                placement="bottomLeft"
                open={open}
                onOpenChange={setOpen}
                content={columnSettingsContent}
            >
                <Button icon={<SettingOutlined />}>Columns ({visibleColumns.length})</Button>
            </Popover>

            <Popover title="Room 204 live snapshot" trigger="hover" content={roomSummaryContent}>
                <Button icon={<InfoCircleOutlined />}>Hover room summary</Button>
            </Popover>

            {visibleColumns.map((col) => (
                <Tag key={col}>{col}</Tag>
            ))}
        </Flex>
    );
};

