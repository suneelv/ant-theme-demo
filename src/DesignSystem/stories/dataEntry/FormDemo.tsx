import { useState } from 'react';
import { Button, Divider, Flex, Form, Input, InputNumber, Select, Space, Tag } from 'antd';
import { MinusCircleOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';

interface AlertRuleValues {
    ruleName: string;
    location: string;
    maxCo2: number;
    recipients: string[];
}

const ZONE_OPTIONS = [
    { value: 'Building A · Floor 2 · Room 204', label: 'Building A · Floor 2 · Room 204' },
    { value: 'North Campus · Lobby', label: 'North Campus · Lobby' },
];

const CAMPUS_OPTIONS = [
    { value: 'north', label: 'North Campus' },
    { value: 'south', label: 'South Campus' },
];

export const FormDemo = () => {
    const [form] = Form.useForm<AlertRuleValues>();
    const [savedSummary, setSavedSummary] = useState<string | null>(null);

    return (
        <Flex vertical gap={16}>
            <Form layout="inline" initialValues={{ campus: 'north' }}>
                <Form.Item name="campus" label="Campus">
                    <Select style={{ width: 150 }} options={CAMPUS_OPTIONS} />
                </Form.Item>
                <Form.Item name="asset" label="Asset">
                    <Input placeholder="Air Sensor 01" style={{ width: 150 }} />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" icon={<SearchOutlined />}>Filter</Button>
                </Form.Item>
            </Form>
            <Divider style={{ margin: 0 }} />
            <Form<AlertRuleValues>
                form={form}
                layout="vertical"
                style={{ maxWidth: 460 }}
                initialValues={{
                    ruleName: 'Room 204 CO₂ threshold',
                    location: 'Building A · Floor 2 · Room 204',
                    maxCo2: 900,
                    recipients: ['facilities-north@example.com'],
                }}
                onFinish={(v) => setSavedSummary(`${v.ruleName} (${v.maxCo2} ppm, ${v.recipients.length} recipients)`)}
            >
                <Form.Item name="ruleName" label="Alert rule name" rules={[{ required: true, message: 'Required.' }]}>
                    <Input placeholder="Room 204 CO₂ threshold" />
                </Form.Item>
                <Flex gap={12}>
                    <Form.Item name="location" label="Zone" style={{ flex: 1 }} rules={[{ required: true }]}>
                        <Select options={ZONE_OPTIONS} />
                    </Form.Item>
                    <Form.Item name="maxCo2" label="CO₂ limit" extra="Keep below 1000 ppm." rules={[{ required: true }]}>
                        <InputNumber min={400} max={2000} step={50} suffix="ppm" style={{ width: 145 }} />
                    </Form.Item>
                </Flex>
                <Form.List name="recipients">
                    {(fields, { add, remove }) => (
                        <Flex vertical gap={8} style={{ marginBottom: 16 }}>
                            {fields.map((field) => (
                                <Flex key={field.key} gap={8} align="center">
                                    <Form.Item
                                        name={field.name}
                                        style={{ flex: 1, marginBottom: 0 }}
                                        extra={field.name === 0 ? 'Primary on-call notification email' : undefined}
                                        rules={[{ required: true, type: 'email', message: 'Enter a valid email.' }]}
                                    >
                                        <Input placeholder="recipient@example.com" />
                                    </Form.Item>
                                    {fields.length > 1 && (
                                        <Button
                                            type="text"
                                            danger
                                            aria-label="Remove recipient"
                                            icon={<MinusCircleOutlined />}
                                            onClick={() => remove(field.name)}
                                        />
                                    )}
                                </Flex>
                            ))}
                            <Button type="dashed" icon={<PlusOutlined />} onClick={() => add('')}>Add recipient</Button>
                        </Flex>
                    )}
                </Form.List>
                <Space>
                    <Button type="primary" htmlType="submit">Save rule</Button>
                    <Button htmlType="button" onClick={() => { form.resetFields(); setSavedSummary(null); }}>Reset</Button>
                    {savedSummary && <Tag color="success">{savedSummary}</Tag>}
                </Space>
            </Form>
        </Flex>
    );
};

