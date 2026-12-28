import { Flex, Typography, theme } from 'antd';

const { Title, Text, Paragraph, Link } = Typography;

export const TypographyDemo = () => {
    const { token } = theme.useToken();

    return (
        <Flex vertical gap={token.marginSM}>
            <Flex vertical gap={token.marginXXS}>
                <Title level={2} style={{ margin: 0 }}>
                    North Campus facilities
                </Title>
                <Title level={3} style={{ margin: 0 }}>
                    Building A operations
                </Title>
                <Title level={4} style={{ margin: 0 }}>
                    Floor 2 climate zones
                </Title>
                <Title level={5} style={{ margin: 0 }}>
                    Room 204 telemetry
                </Title>
            </Flex>

            <Flex gap={token.marginSM} wrap align="center">
                <Text strong>Air Sensor 01</Text>
                <Text type="secondary">North Campus / Building A</Text>
                <Text type="success">Online (21.4 °C)</Text>
                <Text type="warning">Filter due in 5 days</Text>
                <Text type="danger">CO2 threshold exceeded</Text>
                <Text disabled>Archived zone</Text>
            </Flex>

            <Flex gap={token.marginSM} wrap align="center">
                <Text code>AS-204-01</Text>
                <Text copyable={{ text: 'North Campus / Building A / Floor 2 / Room 204' }}>
                    Copy Room 204 path
                </Text>
                <Link href="#floor-2-schedule" onClick={(event) => event.preventDefault()}>
                    Open Floor 2 HVAC schedule
                </Link>
            </Flex>

            <Paragraph
                type="secondary"
                style={{ maxWidth: 440, marginBottom: 0 }}
                ellipsis={{
                    rows: 2,
                    tooltip:
                        'Air Sensor 01 monitors temperature, relative humidity, and CO2 levels across Room 204 on Floor 2 of Building A at North Campus, reporting samples every 60 seconds during active occupancy hours.',
                }}
            >
                Air Sensor 01 monitors temperature, relative humidity, and CO2 levels across Room 204 on Floor 2 of
                Building A at North Campus, reporting samples every 60 seconds during active occupancy hours.
            </Paragraph>
        </Flex>
    );
};

