import { useState } from 'react';
import { Button, Flex, Steps, Typography, theme } from 'antd';

const { Text } = Typography;

const COMMISSIONING_STEPS = [
    { title: 'Assign room', content: 'North Campus · Building A · Room 204' },
    { title: 'Pair hardware', content: 'Bind Air Sensor 01 serial' },
    { title: 'Verify baseline', content: 'Confirm CO2 and temperature stream' },
];

const ERROR_STEPS = [
    { title: 'Assign room', content: 'Room 204 selected' },
    { title: 'Pair hardware', content: 'Gateway timeout on Floor 2' },
    { title: 'Verify baseline', content: 'Waiting on pairing' },
];

export const StepsDemo = () => {
    const { token } = theme.useToken();
    const [current, setCurrent] = useState(1);

    return (
        <Flex vertical gap={token.marginLG}>
            <Flex vertical gap={token.marginSM}>
                <Steps current={current} onChange={setCurrent} items={COMMISSIONING_STEPS} />
                <Flex gap={token.marginXS} align="center">
                    <Button disabled={current === 0} onClick={() => setCurrent((prev) => prev - 1)}>
                        Previous
                    </Button>
                    <Button
                        type="primary"
                        disabled={current === COMMISSIONING_STEPS.length - 1}
                        onClick={() => setCurrent((prev) => prev + 1)}
                    >
                        Next step
                    </Button>
                    <Text type="secondary">Click any step header or use the buttons to advance.</Text>
                </Flex>
            </Flex>

            <Steps size="small" current={current} items={COMMISSIONING_STEPS} />

            <Steps type="dot" current={current} items={COMMISSIONING_STEPS} />

            <Steps size="small" current={1} status="error" items={ERROR_STEPS} />
        </Flex>
    );
};

