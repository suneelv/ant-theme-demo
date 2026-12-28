import { useState } from 'react';
import { Button, Flex, Typography, Upload } from 'antd';
import type { UploadFile } from 'antd';
import { InboxOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons';

const { Text } = Typography;

const FLOORPLAN_THUMB =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="102" height="102" viewBox="0 0 102 102"><rect width="102" height="102" fill="%23e6f6f6"/><rect x="14" y="14" width="74" height="74" fill="none" stroke="%23008188" stroke-width="3"/><line x1="50" y1="14" x2="50" y2="88" stroke="%23008188" stroke-width="2"/><text x="51" y="56" font-family="sans-serif" font-size="12" fill="%23005258" text-anchor="middle">FL 2</text></svg>';

const INITIAL_DOCUMENTS: UploadFile[] = [
    {
        uid: 'doc-1',
        name: 'building-a-floor-2-inspection.pdf',
        status: 'done',
    },
    {
        uid: 'doc-2',
        name: 'air-sensor-01-calibration.csv',
        status: 'done',
    },
];

const INITIAL_CARDS: UploadFile[] = [
    {
        uid: 'card-1',
        name: 'room-204-layout.svg',
        status: 'done',
        url: FLOORPLAN_THUMB,
    },
];

export const UploadDemo = () => {
    const [cardFiles, setCardFiles] = useState<UploadFile[]>(INITIAL_CARDS);

    return (
        <Flex vertical gap={20}>
            <Upload.Dragger multiple beforeUpload={() => false}>
                <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                </p>
                <p className="ant-upload-text">Drop floorplan CAD or sensor commissioning files here</p>
                <Text type="secondary">Supports local file selection without network upload</Text>
            </Upload.Dragger>

            <Flex wrap gap={24} align="flex-start">
                <Upload defaultFileList={INITIAL_DOCUMENTS} beforeUpload={() => false}>
                    <Button icon={<UploadOutlined />}>Attach report</Button>
                </Upload>

                <Upload
                    listType="picture-card"
                    fileList={cardFiles}
                    beforeUpload={() => false}
                    onChange={({ fileList }) => setCardFiles(fileList)}
                >
                    <Flex vertical align="center" gap={4}>
                        <PlusOutlined />
                        <span>Add photo</span>
                    </Flex>
                </Upload>
            </Flex>
        </Flex>
    );
};

