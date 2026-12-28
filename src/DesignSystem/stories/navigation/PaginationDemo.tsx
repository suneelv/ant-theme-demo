import { useState } from 'react';
import { Flex, Pagination, Typography, theme } from 'antd';

const { Text } = Typography;

const TOTAL_SENSORS = 148;

export const PaginationDemo = () => {
    const { token } = theme.useToken();
    const [page, setPage] = useState(2);
    const [pageSize, setPageSize] = useState(10);

    return (
        <Flex vertical gap={token.marginMD}>
            <Flex vertical gap={token.marginXXS}>
                <Text type="secondary">Full table pagination (North Campus sensor inventory)</Text>
                <Pagination
                    current={page}
                    pageSize={pageSize}
                    total={TOTAL_SENSORS}
                    showSizeChanger
                    showQuickJumper
                    showTotal={(total, [start, end]) => `${start} to ${end} of ${total} sensors`}
                    onChange={(nextPage, nextSize) => {
                        setPage(nextPage);
                        setPageSize(nextSize);
                    }}
                />
            </Flex>

            <Flex vertical gap={token.marginXXS}>
                <Text type="secondary">Small pagination (Building A · Floor 2 drawer list)</Text>
                <Pagination
                    size="small"
                    current={page}
                    pageSize={pageSize}
                    total={TOTAL_SENSORS}
                    showTotal={(total) => `${total} items`}
                    onChange={(nextPage) => setPage(nextPage)}
                />
            </Flex>

            <Flex vertical gap={token.marginXXS}>
                <Text type="secondary">Simple pager (Room 204 reading history)</Text>
                <Pagination
                    simple
                    current={page}
                    pageSize={pageSize}
                    total={TOTAL_SENSORS}
                    onChange={(nextPage) => setPage(nextPage)}
                />
            </Flex>
        </Flex>
    );
};

