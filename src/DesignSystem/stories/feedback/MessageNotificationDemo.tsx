import { App, Button, Flex, Typography, theme } from 'antd';

const { Text } = Typography;

export const MessageNotificationDemo = () => {
    const { token } = theme.useToken();
    const { message, notification } = App.useApp();

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex vertical gap={token.marginXS}>
                <Text type="secondary">Toast messages via App.useApp()</Text>
                <Flex gap={token.marginXS} wrap>
                    <Button onClick={() => message.success('Room 204 schedule saved.')}>Success</Button>
                    <Button onClick={() => message.info('Floor 2 ventilation set to auto.')}>Info</Button>
                    <Button onClick={() => message.warning('Air Sensor 01 battery at 15%.')}>Warning</Button>
                    <Button danger onClick={() => message.error('Gateway unreachable in Building A.')}>
                        Error
                    </Button>
                    <Button onClick={() => message.loading('Polling North Campus sensors...')}>Loading</Button>
                </Flex>
            </Flex>

            <Flex vertical gap={token.marginXS}>
                <Text type="secondary">Corner notifications with title, description, and actions</Text>
                <Flex gap={token.marginXS} wrap>
                    <Button
                        type="primary"
                        onClick={() =>
                            notification.open({
                                type: 'info',
                                title: 'Calibration ready for Air Sensor 01',
                                description: 'Apply the updated Floor 2 baseline to Room 204 in Building A.',
                                actions: (
                                    <Button type="primary" size="small" onClick={() => notification.destroy()}>
                                        Apply baseline
                                    </Button>
                                ),
                            })
                        }
                    >
                        Notification with action
                    </Button>
                    <Button
                        onClick={() =>
                            notification.success({
                                title: 'Sensor online',
                                description: 'Air Sensor 01 resumed reporting from North Campus / Room 204.',
                            })
                        }
                    >
                        Success notice
                    </Button>
                    <Button
                        onClick={() =>
                            notification.warning({
                                title: 'Filter maintenance due',
                                description: 'Floor 2 air handling filter reaches service hours in 5 days.',
                            })
                        }
                    >
                        Warning notice
                    </Button>
                    <Button
                        danger
                        onClick={() =>
                            notification.error({
                                title: 'CO2 threshold exceeded',
                                description: 'Room 204 exceeded 1,000 ppm on Floor 2.',
                            })
                        }
                    >
                        Error notice
                    </Button>
                </Flex>
            </Flex>
        </Flex>
    );
};

