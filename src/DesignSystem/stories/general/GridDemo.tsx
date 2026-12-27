import { Card, Col, Flex, Grid, Row, Tag, Typography, theme } from 'antd';

const { Text, Title } = Typography;

const METRICS: readonly { id: string; label: string; value: string; detail: string }[] = [
    { id: 'temp', label: 'Room 204 temperature', value: '21.4 °C', detail: 'Air Sensor 01 · Normal' },
    { id: 'co2', label: 'Floor 2 CO2 average', value: '412 ppm', detail: 'Building A · Fresh air active' },
    { id: 'humidity', label: 'Relative humidity', value: '44%', detail: 'North Campus target 40% to 50%' },
    { id: 'occupancy', label: 'Room 204 occupancy', value: '14 / 20', detail: 'Conference mode active' },
];

export const GridDemo = () => {
    const { token } = theme.useToken();
    const screens = Grid.useBreakpoint();
    const activeBreakpoints = Object.entries(screens)
        .filter(([, matched]) => Boolean(matched))
        .map(([breakpoint]) => breakpoint);

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex gap={token.marginXS} wrap align="center">
                <Text type="secondary">Active breakpoints:</Text>
                {activeBreakpoints.map((breakpoint) => (
                    <Tag key={breakpoint} color="processing" variant="filled" style={{ marginInlineEnd: 0 }}>
                        {breakpoint}
                    </Tag>
                ))}
            </Flex>

            <Row gutter={[16, 16]}>
                {METRICS.map((metric) => (
                    <Col key={metric.id} xs={24} sm={12} lg={6}>
                        <Card variant="outlined" size="small">
                            <Flex vertical gap={token.marginXXS}>
                                <Text type="secondary">{metric.label}</Text>
                                <Title level={4} style={{ margin: 0 }}>
                                    {metric.value}
                                </Title>
                                <Text type="secondary">{metric.detail}</Text>
                            </Flex>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Flex>
    );
};

