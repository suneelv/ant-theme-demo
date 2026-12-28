import { useState } from 'react';
import { Button, Flex, Result, Segmented, theme } from 'antd';

type DemoResultStatus = 'success' | 'warning' | '403' | '404';

const RESULT_COPY: Record<DemoResultStatus, { title: string; subTitle: string; primaryAction: string }> = {
    success: {
        title: 'Air Sensor 01 commissioned',
        subTitle: 'Telemetry is streaming from North Campus / Building A / Floor 2 / Room 204.',
        primaryAction: 'Open Room 204 dashboard',
    },
    warning: {
        title: 'Calibration drift detected',
        subTitle: 'Air Sensor 01 in Room 204 is 1.2 °C above adjacent Floor 2 reference sensors.',
        primaryAction: 'Run recalibration',
    },
    '403': {
        title: '403 · Restricted HVAC controls',
        subTitle: 'Operator permissions are required to modify Building A supply setpoints.',
        primaryAction: 'Request operator role',
    },
    '404': {
        title: '404 · Zone not found',
        subTitle: 'No room or sensor matches that identifier in North Campus.',
        primaryAction: 'Return to Floor 2 directory',
    },
};

export const ResultDemo = () => {
    const { token } = theme.useToken();
    const [status, setStatus] = useState<DemoResultStatus>('success');
    const current = RESULT_COPY[status];

    return (
        <Flex vertical gap={token.marginSM}>
            <Segmented<DemoResultStatus>
                options={[
                    { label: 'Success', value: 'success' },
                    { label: 'Warning', value: 'warning' },
                    { label: '403 Forbidden', value: '403' },
                    { label: '404 Not found', value: '404' },
                ]}
                value={status}
                onChange={setStatus}
                style={{ alignSelf: 'flex-start' }}
            />

            <Result
                status={status}
                title={current.title}
                subTitle={current.subTitle}
                extra={[
                    <Button key="primary" type="primary" onClick={() => setStatus('success')}>
                        {current.primaryAction}
                    </Button>,
                    <Button key="secondary" onClick={() => setStatus('warning')}>
                        Inspect diagnostics
                    </Button>,
                ]}
            />
        </Flex>
    );
};

