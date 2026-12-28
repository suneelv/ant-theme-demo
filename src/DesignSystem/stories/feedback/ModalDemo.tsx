import { useState } from 'react';
import { App, Button, Flex, Input, Modal, Typography, theme } from 'antd';

const { Text } = Typography;

export const ModalDemo = () => {
    const { token } = theme.useToken();
    const { modal } = App.useApp();
    const [open, setOpen] = useState(false);
    const [savedRoom, setSavedRoom] = useState('Room 204');
    const [roomName, setRoomName] = useState('Room 204');
    const [statusNote, setStatusNote] = useState('Air Sensor 01 assigned to Room 204');

    const openDangerConfirm = () => {
        modal.confirm({
            title: 'Decommission Air Sensor 01?',
            content:
                'Live polling stops for North Campus / Building A / Floor 2. Historical readings remain archived.',
            okText: 'Decommission',
            cancelText: 'Keep active',
            okButtonProps: { danger: true },
            onOk: () => setStatusNote('Air Sensor 01 decommissioned'),
        });
    };

    return (
        <Flex vertical gap={token.marginSM}>
            <Flex gap={token.marginXS} wrap align="center">
                <Button
                    type="primary"
                    onClick={() => {
                        setRoomName(savedRoom);
                        setOpen(true);
                    }}
                >
                    Edit sensor assignment
                </Button>
                <Button danger onClick={openDangerConfirm}>
                    Decommission sensor
                </Button>
            </Flex>

            <Text type="secondary">Current status: {statusNote}</Text>

            <Modal
                open={open}
                destroyOnHidden
                title="Reassign Air Sensor 01"
                okText="Save assignment"
                onOk={() => {
                    const target = roomName.trim() || 'Room 204';
                    setSavedRoom(target);
                    setStatusNote(`Air Sensor 01 assigned to ${target}`);
                    setOpen(false);
                }}
                onCancel={() => {
                    setRoomName(savedRoom);
                    setOpen(false);
                }}
            >
                <Flex vertical gap={token.marginXS}>
                    <Text type="secondary">North Campus · Building A · Floor 2</Text>
                    <Input
                        value={roomName}
                        onChange={(event) => setRoomName(event.target.value)}
                        placeholder="Enter room label"
                    />
                </Flex>
            </Modal>
        </Flex>
    );
};

