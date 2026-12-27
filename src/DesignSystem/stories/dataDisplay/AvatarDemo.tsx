import { Avatar, Flex, Tooltip, Typography, theme } from 'antd';
import { BuildOutlined, DashboardOutlined, ToolOutlined, UserOutlined } from '@ant-design/icons';

const { Text } = Typography;

export const AvatarDemo = () => {
    const { token } = theme.useToken();

    return (
        <Flex vertical gap={16}>
            <Flex wrap gap={16} align="center">
                <Avatar size="large" style={{ backgroundColor: token.colorPrimary }}>
                    NC
                </Avatar>
                <Avatar style={{ backgroundColor: token.colorPrimaryHover }}>BA</Avatar>
                <Avatar size="small" style={{ backgroundColor: token.colorInfo }}>
                    F2
                </Avatar>
                <Text type="secondary">Initials pinned to 24px (large) and 18px (default)</Text>
            </Flex>

            <Flex wrap gap={16} align="center">
                <Avatar size={48} icon={<UserOutlined />} />
                <Avatar size="large" icon={<ToolOutlined />} />
                <Avatar
                    shape="square"
                    size="large"
                    style={{ backgroundColor: token.colorPrimaryBg, color: token.colorPrimaryText }}
                    icon={<BuildOutlined />}
                />
                <Avatar
                    shape="square"
                    style={{ backgroundColor: token.colorPrimaryBg, color: token.colorPrimaryText }}
                    icon={<DashboardOutlined />}
                />
                <Avatar shape="square" size="small" icon={<UserOutlined />} />
            </Flex>

            <Flex wrap gap={12} align="center">
                <Text type="secondary">On-call shift team:</Text>
                <Avatar.Group max={{ count: 3 }}>
                    <Tooltip title="Alex Rivera · Facilities Lead">
                        <Avatar style={{ backgroundColor: token.colorPrimary }}>AR</Avatar>
                    </Tooltip>
                    <Tooltip title="Morgan Lee · HVAC Technician">
                        <Avatar style={{ backgroundColor: token.colorPrimaryHover }}>ML</Avatar>
                    </Tooltip>
                    <Tooltip title="Samira Patel · Controls Engineer">
                        <Avatar style={{ backgroundColor: token.colorSuccess }}>SP</Avatar>
                    </Tooltip>
                    <Tooltip title="Jordan Chen · Night Shift">
                        <Avatar style={{ backgroundColor: token.colorInfo }}>JC</Avatar>
                    </Tooltip>
                    <Tooltip title="Taylor Kim · Floor 2 Coordinator">
                        <Avatar icon={<UserOutlined />} />
                    </Tooltip>
                </Avatar.Group>
            </Flex>
        </Flex>
    );
};

