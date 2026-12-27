import { Button, Flex, Tooltip, theme } from 'antd';
import type { TooltipProps } from 'antd';
import { InfoCircleOutlined, LockOutlined } from '@ant-design/icons';

const PLACEMENTS: NonNullable<TooltipProps['placement']>[] = ['top', 'bottom', 'left', 'right'];

export const TooltipDemo = () => {
    const { token } = theme.useToken();

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={12} align="center">
                {PLACEMENTS.map((placement) => (
                    <Tooltip
                        key={placement}
                        placement={placement}
                        title={`Air Sensor 01 · 21.4 °C (${placement})`}
                    >
                        <Button>{placement.charAt(0).toUpperCase() + placement.slice(1)}</Button>
                    </Tooltip>
                ))}
            </Flex>

            <Flex wrap gap={12} align="center">
                <Tooltip
                    title="Primary theme highlight · Room 204 nominal"
                    color={token.colorPrimary}
                    styles={{ container: { color: token.colorTextLightSolid } }}
                >
                    <Button icon={<InfoCircleOutlined />}>Primary color tooltip</Button>
                </Tooltip>

                <Tooltip title="Override locked during active occupancy schedule">
                    <span style={{ display: 'inline-block' }}>
                        <Button disabled icon={<LockOutlined />}>
                            Purge damper
                        </Button>
                    </span>
                </Tooltip>
            </Flex>
        </Flex>
    );
};

