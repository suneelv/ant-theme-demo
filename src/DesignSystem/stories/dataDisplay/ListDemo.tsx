import { useState } from 'react';
import { Avatar, Button, List, Tag, theme } from 'antd';
import { AlertOutlined, CheckCircleOutlined, DashboardOutlined } from '@ant-design/icons';

interface SpaceFeedItem {
    id: string;
    title: string;
    location: string;
    status: 'Nominal' | 'High CO₂' | 'Calibrating';
    color: 'success' | 'warning' | 'processing';
}

const INITIAL_FEED: SpaceFeedItem[] = [
    {
        id: 'sensor-01',
        title: 'Air Sensor 01 · 21.4 °C, 520 ppm CO₂',
        location: 'North Campus · Building A · Floor 2 · Room 204',
        status: 'Nominal',
        color: 'success',
    },
    {
        id: 'sensor-02',
        title: 'Air Sensor 02 · 24.8 °C, 940 ppm CO₂',
        location: 'North Campus · Building A · Floor 2 · Room 208',
        status: 'High CO₂',
        color: 'warning',
    },
    {
        id: 'hvac-01',
        title: 'HVAC Controller 01 · Supply damper self-check',
        location: 'North Campus · Building A · Floor 1 · Main Lobby',
        status: 'Calibrating',
        color: 'processing',
    },
];

export const ListDemo = () => {
    const { token } = theme.useToken();
    const [acknowledgedIds, setAcknowledgedIds] = useState<string[]>([]);

    const toggleAcknowledge = (id: string) => {
        setAcknowledgedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
        );
    };

    return (
        <List<SpaceFeedItem>
            bordered
            itemLayout="horizontal"
            dataSource={INITIAL_FEED}
            rowKey="id"
            renderItem={(item) => {
                const acknowledged = acknowledgedIds.includes(item.id);
                return (
                    <List.Item
                        actions={[
                            <Tag key="status" color={item.color}>
                                {item.status}
                            </Tag>,
                            <Button
                                key="ack"
                                type="link"
                                size="small"
                                onClick={() => toggleAcknowledge(item.id)}
                            >
                                {acknowledged ? 'Acknowledged' : 'Acknowledge'}
                            </Button>,
                        ]}
                    >
                        <List.Item.Meta
                            avatar={
                                <Avatar
                                    style={{
                                        backgroundColor:
                                            item.color === 'warning' ? token.colorWarningBg : token.colorPrimaryBg,
                                        color:
                                            item.color === 'warning' ? token.colorWarningText : token.colorPrimaryText,
                                    }}
                                    icon={
                                        acknowledged ? (
                                            <CheckCircleOutlined />
                                        ) : item.color === 'warning' ? (
                                            <AlertOutlined />
                                        ) : (
                                            <DashboardOutlined />
                                        )
                                    }
                                />
                            }
                            title={item.title}
                            description={item.location}
                        />
                    </List.Item>
                );
            }}
        />
    );
};

