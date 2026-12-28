import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
    Breadcrumb,
    Button,
    Card,
    Checkbox,
    Descriptions,
    Divider,
    Drawer,
    Flex,
    Grid,
    Input,
    Popover,
    Splitter,
    Switch,
    Table,
    Tag,
    Typography,
    theme,
} from 'antd';
import type { DescriptionsProps, TableColumnsType } from 'antd';
import { createStyles } from 'antd-style';
import {
    AppstoreOutlined,
    BankOutlined,
    BuildOutlined,
    CloseOutlined,
    CompassOutlined,
    GatewayOutlined,
    GlobalOutlined,
    SearchOutlined,
    SettingOutlined,
} from '@ant-design/icons';

export type LocationTableLevel = 'region' | 'campus' | 'building' | 'floor' | 'zone' | 'room';

export type LocationTableStatus = 'active' | 'maintenance';

export interface LocationTableRow {
    id: string;
    name: string;
    code: string;
    type: LocationTableLevel;
    areaSqm?: number;
    capacity?: number;
    workstations?: number;
    occupancyPct?: number;
    status?: LocationTableStatus;
    description?: string;
    children?: LocationTableRow[];
}

export interface LocationTreeTableProps {
    data: LocationTableRow[];
    loading?: boolean;
    defaultCompact?: boolean;
    title?: string;
}

type OptionalColumnKey = 'code' | 'areaSqm' | 'capacity' | 'workstations' | 'occupancyPct' | 'status';

interface IndexedLocationEntry {
    row: LocationTableRow;
    trail: LocationTableRow[];
}

const OPTIONAL_COLUMN_OPTIONS: readonly { key: OptionalColumnKey; label: string }[] = [
    { key: 'code', label: 'Code' },
    { key: 'areaSqm', label: 'Area (m²)' },
    { key: 'capacity', label: 'Capacity' },
    { key: 'workstations', label: 'Workstations' },
    { key: 'occupancyPct', label: 'Occupancy' },
    { key: 'status', label: 'Status' },
];

const LEVEL_ICONS = {
    region: <GlobalOutlined />,
    campus: <CompassOutlined />,
    building: <BankOutlined />,
    floor: <BuildOutlined />,
    zone: <GatewayOutlined />,
    room: <AppstoreOutlined />,
} satisfies Record<LocationTableLevel, ReactNode>;

const LEVEL_LABELS = {
    region: 'Region',
    campus: 'Campus',
    building: 'Building',
    floor: 'Floor',
    zone: 'Zone',
    room: 'Room',
} satisfies Record<LocationTableLevel, string>;

const NUMBER_FORMATTER = new Intl.NumberFormat('en-US');

const escapeRegExp = (input: string): string => input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const renderHighlighted = (text: string, query: string, markClassName: string): ReactNode => {
    const trimmed = query.trim();
    if (!trimmed) {
        return text;
    }
    const parts = text.split(new RegExp(`(${escapeRegExp(trimmed)})`, 'gi'));
    const lower = trimmed.toLowerCase();
    return parts.map((part, index) =>
        part.toLowerCase() === lower ? (
            <mark key={`${index}-${part}`} className={markClassName}>
                {part}
            </mark>
        ) : (
            part
        ),
    );
};

const filterTableRows = (rows: readonly LocationTableRow[], lowerQuery: string): LocationTableRow[] =>
    rows.flatMap((row) => {
        const directMatch =
            row.name.toLowerCase().includes(lowerQuery) || row.code.toLowerCase().includes(lowerQuery);
        const filteredChildren = row.children ? filterTableRows(row.children, lowerQuery) : [];

        if (!directMatch && filteredChildren.length === 0) {
            return [];
        }
        return [
            {
                ...row,
                children: filteredChildren.length > 0 ? filteredChildren : undefined,
            },
        ];
    });

const collectBranchRowIds = (rows: readonly LocationTableRow[], maxDepth?: number, depth = 0): string[] => {
    const ids: string[] = [];
    for (const row of rows) {
        if (row.children && row.children.length > 0) {
            if (maxDepth === undefined || depth < maxDepth) {
                ids.push(row.id);
            }
            ids.push(...collectBranchRowIds(row.children, maxDepth, depth + 1));
        }
    }
    return ids;
};

const countRows = (rows: readonly LocationTableRow[]): number =>
    rows.reduce((sum, row) => sum + 1 + (row.children ? countRows(row.children) : 0), 0);

const buildLocationIndex = (
    rows: readonly LocationTableRow[],
    ancestors: readonly LocationTableRow[] = [],
    map = new Map<string, IndexedLocationEntry>(),
): Map<string, IndexedLocationEntry> => {
    for (const row of rows) {
        const trail = [...ancestors, row];
        map.set(row.id, { row, trail });
        if (row.children) {
            buildLocationIndex(row.children, trail, map);
        }
    }
    return map;
};

const formatMetric = (value: number | undefined): string =>
    value !== undefined ? NUMBER_FORMATTER.format(value) : '—';

const renderStatusTag = (status: LocationTableStatus | undefined, className: string): ReactNode => {
    if (!status) {
        return '—';
    }
    const isMaintenance = status === 'maintenance';
    return (
        <Tag color={isMaintenance ? 'warning' : 'success'} variant="filled" className={className}>
            {isMaintenance ? 'Maintenance' : 'Active'}
        </Tag>
    );
};

const useStyles = createStyles(({ token, css }) => ({
    wrapper: css`
        display: flex;
        flex-direction: column;
        gap: ${token.marginSM}px;
    `,
    tableCard: css`
        position: relative;
        overflow: hidden;
    `,
    mark: css`
        background: ${token.colorPrimaryBg};
        color: ${token.colorText};
        padding: 0 2px;
        border-radius: 2px;
    `,
    clickableRow: css`
        cursor: pointer;

        &:focus-visible {
            outline: ${token.lineWidthFocus}px solid ${token.colorPrimaryBorder};
            outline-offset: -${token.lineWidthFocus}px;
        }
    `,
    selectedRow: css`
        && > td {
            background: ${token.controlItemBgActive};
        }

        &&:hover > td {
            background: ${token.controlItemBgActiveHover};
        }
    `,
    codeCell: css`
        font-family: ${token.fontFamilyCode};
        font-size: ${token.fontSizeSM}px;
        color: ${token.colorTextSecondary};
    `,
    flushTag: css`
        margin-inline-end: 0;
    `,
    inspectorPanel: css`
        height: 100%;
        padding: ${token.padding}px;
        background: ${token.colorBgContainer};
        border-inline-start: 1px solid ${token.colorSplit};
    `,
    viewPopover: css`
        min-width: 210px;
    `,
}));

export const LocationTreeTable = ({
    data,
    loading = false,
    defaultCompact = false,
    title = 'Locations',
}: LocationTreeTableProps) => {
    const { token } = theme.useToken();
    const { styles, cx } = useStyles();
    const screens = Grid.useBreakpoint();
    const isDesktop = screens.md !== false;

    const [query, setQuery] = useState('');
    const trimmedQuery = query.trim();

    const [compact, setCompact] = useState(defaultCompact);
    const [visibleColumns, setVisibleColumns] = useState<ReadonlySet<OptionalColumnKey>>(
        () => new Set(OPTIONAL_COLUMN_OPTIONS.map((option) => option.key)),
    );

    const defaultExpandedKeys = useMemo(() => collectBranchRowIds(data, 2), [data]);
    const [userExpandedKeys, setUserExpandedKeys] = useState<string[] | null>(null);
    const [searchExpandedKeys, setSearchExpandedKeys] = useState<string[] | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [inspectorSize, setInspectorSize] = useState<number | string>(320);

    const filteredData = useMemo(
        () => (trimmedQuery ? filterTableRows(data, trimmedQuery.toLowerCase()) : data),
        [data, trimmedQuery],
    );

    const allVisibleBranchIds = useMemo(() => collectBranchRowIds(filteredData), [filteredData]);
    const totalVisibleCount = useMemo(() => countRows(filteredData), [filteredData]);

    const expandedRowKeys = trimmedQuery
        ? (searchExpandedKeys ?? allVisibleBranchIds)
        : (userExpandedKeys ?? defaultExpandedKeys);

    const expandedSet = useMemo(() => new Set(expandedRowKeys), [expandedRowKeys]);

    const updateExpandedKeys = (nextKeys: string[]) => {
        if (trimmedQuery) {
            setSearchExpandedKeys(nextKeys);
        } else {
            setUserExpandedKeys(nextKeys);
        }
    };

    const locationIndex = useMemo(() => buildLocationIndex(data), [data]);
    const selectedEntry = selectedId ? (locationIndex.get(selectedId) ?? null) : null;

    const toggleColumn = (columnKey: OptionalColumnKey, checked: boolean) => {
        setVisibleColumns((prev) => {
            const next = new Set(prev);
            if (checked) {
                next.add(columnKey);
            } else {
                next.delete(columnKey);
            }
            return next;
        });
    };

    const columns = useMemo<TableColumnsType<LocationTableRow>>(
        () => [
            {
                title: 'Name',
                dataIndex: 'name',
                key: 'name',
                render: (_value: unknown, record) => (
                    <Flex align="center" gap={token.marginXS} component="span" style={{ display: 'inline-flex' }}>
                        <span style={{ color: token.colorTextSecondary, display: 'inline-flex' }}>
                            {LEVEL_ICONS[record.type]}
                        </span>
                        <Typography.Text strong={Boolean(record.children && record.children.length > 0)}>
                            {renderHighlighted(record.name, trimmedQuery, styles.mark)}
                        </Typography.Text>
                    </Flex>
                ),
            },
            {
                title: 'Code',
                dataIndex: 'code',
                key: 'code',
                width: 140,
                hidden: !visibleColumns.has('code'),
                render: (_value: unknown, record) => (
                    <span className={styles.codeCell}>
                        {renderHighlighted(record.code, trimmedQuery, styles.mark)}
                    </span>
                ),
            },
            {
                title: 'Area (m²)',
                dataIndex: 'areaSqm',
                key: 'areaSqm',
                align: 'right',
                width: 110,
                hidden: !visibleColumns.has('areaSqm'),
                render: (_value: unknown, record) => formatMetric(record.areaSqm),
            },
            {
                title: 'Capacity',
                dataIndex: 'capacity',
                key: 'capacity',
                align: 'right',
                width: 100,
                hidden: !visibleColumns.has('capacity'),
                render: (_value: unknown, record) => formatMetric(record.capacity),
            },
            {
                title: 'Workstations',
                dataIndex: 'workstations',
                key: 'workstations',
                align: 'right',
                width: 120,
                hidden: !visibleColumns.has('workstations'),
                render: (_value: unknown, record) => formatMetric(record.workstations),
            },
            {
                title: 'Occupancy',
                dataIndex: 'occupancyPct',
                key: 'occupancyPct',
                align: 'right',
                width: 110,
                hidden: !visibleColumns.has('occupancyPct'),
                render: (_value: unknown, record) =>
                    record.occupancyPct !== undefined ? `${record.occupancyPct}%` : '—',
            },
            {
                title: 'Status',
                dataIndex: 'status',
                key: 'status',
                width: 130,
                hidden: !visibleColumns.has('status'),
                render: (_value: unknown, record) => renderStatusTag(record.status, styles.flushTag),
            },
        ],
        [visibleColumns, token.colorTextSecondary, trimmedQuery, styles.mark, styles.codeCell, styles.flushTag],
    );

    const viewSettingsContent = (
        <div className={styles.viewPopover}>
            <Flex align="center" justify="space-between">
                <Typography.Text>Compact rows</Typography.Text>
                <Switch size="small" checked={compact} onChange={setCompact} />
            </Flex>
            <Divider style={{ margin: `${token.marginXS}px 0` }} />
            <Flex vertical gap={token.marginXS}>
                <Typography.Text type="secondary" style={{ fontSize: token.fontSizeSM }}>
                    Visible columns
                </Typography.Text>
                {OPTIONAL_COLUMN_OPTIONS.map((option) => (
                    <Checkbox
                        key={option.key}
                        checked={visibleColumns.has(option.key)}
                        onChange={(event) => toggleColumn(option.key, event.target.checked)}
                    >
                        {option.label}
                    </Checkbox>
                ))}
            </Flex>
        </div>
    );

    const inspectorDescriptions = useMemo<DescriptionsProps['items']>(() => {
        if (!selectedEntry) {
            return [];
        }
        const { row } = selectedEntry;
        return [
            {
                key: 'code',
                label: 'Code',
                children: <span className={styles.codeCell}>{row.code}</span>,
            },
            {
                key: 'area',
                label: 'Area',
                children: row.areaSqm !== undefined ? `${formatMetric(row.areaSqm)} m²` : '—',
            },
            {
                key: 'capacity',
                label: 'Capacity',
                children: formatMetric(row.capacity),
            },
            {
                key: 'workstations',
                label: 'Workstations',
                children: formatMetric(row.workstations),
            },
            {
                key: 'occupancy',
                label: 'Occupancy',
                children: row.occupancyPct !== undefined ? `${row.occupancyPct}%` : '—',
            },
            {
                key: 'status',
                label: 'Status',
                children: renderStatusTag(row.status, styles.flushTag),
            },
        ];
    }, [selectedEntry, styles.codeCell, styles.flushTag]);

    const inspectorBody = selectedEntry ? (
        <Flex vertical gap="middle">
            <Flex align="flex-start" justify="space-between" gap={token.marginXS}>
                <Flex vertical gap={4} style={{ minWidth: 0 }}>
                    <Typography.Text type="secondary" style={{ fontSize: token.fontSizeSM }}>
                        Location Details
                    </Typography.Text>
                    <Typography.Title level={5} style={{ margin: 0 }}>
                        {selectedEntry.row.name}
                    </Typography.Title>
                </Flex>
                {isDesktop ? (
                    <Button
                        type="text"
                        size="small"
                        icon={<CloseOutlined />}
                        aria-label="Close location details"
                        onClick={() => setSelectedId(null)}
                    />
                ) : null}
            </Flex>

            <Breadcrumb
                items={selectedEntry.trail.map((item, idx) => {
                    const isCurrent = idx === selectedEntry.trail.length - 1;
                    if (isCurrent) {
                        return { key: item.id, title: item.name };
                    }
                    return {
                        key: item.id,
                        href: `#${item.id}`,
                        title: item.name,
                        onClick: (event) => {
                            event.preventDefault();
                            setSelectedId(item.id);
                        },
                    };
                })}
            />

            <Flex align="center" gap={token.marginXS}>
                <Tag
                    icon={LEVEL_ICONS[selectedEntry.row.type]}
                    color="processing"
                    variant="filled"
                    className={styles.flushTag}
                >
                    {LEVEL_LABELS[selectedEntry.row.type]}
                </Tag>
            </Flex>

            <Descriptions bordered size="small" column={1} items={inspectorDescriptions} />

            {selectedEntry.row.description ? (
                <Flex vertical gap={4}>
                    <Typography.Text strong style={{ fontSize: token.fontSizeSM }}>
                        Description
                    </Typography.Text>
                    <Typography.Paragraph type="secondary" style={{ margin: 0, fontSize: token.fontSizeSM }}>
                        {selectedEntry.row.description}
                    </Typography.Paragraph>
                </Flex>
            ) : null}
        </Flex>
    ) : null;

    const tableNode = (
        <Table<LocationTableRow>
            rowKey="id"
            pagination={false}
            loading={loading}
            size={compact ? 'small' : 'middle'}
            columns={columns}
            dataSource={filteredData}
            scroll={{ x: 'max-content' }}
            expandable={{
                expandedRowKeys,
                indentSize: 24,
                onExpandedRowsChange: (keys) => updateExpandedKeys(keys.map(String)),
            }}
            onRow={(record) => {
                const hasChildren = Boolean(record.children && record.children.length > 0);
                return {
                    tabIndex: 0,
                    'aria-expanded': hasChildren ? expandedSet.has(record.id) : undefined,
                    'aria-selected': record.id === selectedId,
                    className: cx(styles.clickableRow, record.id === selectedId && styles.selectedRow),
                    onClick: () => setSelectedId(record.id),
                    onKeyDown: (event) => {
                        if (event.target !== event.currentTarget) {
                            return;
                        }
                        if (event.key === 'ArrowRight' && hasChildren && !expandedSet.has(record.id)) {
                            event.preventDefault();
                            updateExpandedKeys([...expandedRowKeys, record.id]);
                            return;
                        }
                        if (event.key === 'ArrowLeft' && hasChildren && expandedSet.has(record.id)) {
                            event.preventDefault();
                            updateExpandedKeys(expandedRowKeys.filter((id) => id !== record.id));
                            return;
                        }
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            setSelectedId(record.id);
                        }
                    },
                };
            }}
        />
    );

    const allBranchesExpanded =
        allVisibleBranchIds.length > 0 && allVisibleBranchIds.every((id) => expandedSet.has(id));

    return (
        <div className={styles.wrapper}>
            <Flex align="center" justify="space-between" gap="small" wrap>
                <Flex align="center" gap={token.marginXS}>
                    <Typography.Title level={5} style={{ margin: 0 }}>
                        {title}
                    </Typography.Title>
                    <Tag variant="filled" className={styles.flushTag}>
                        {totalVisibleCount}
                    </Tag>
                </Flex>

                <Flex align="center" gap={token.marginXS} wrap>
                    <Input
                        prefix={<SearchOutlined />}
                        allowClear
                        value={query}
                        placeholder="Search name or code..."
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setSearchExpandedKeys(null);
                        }}
                        style={{ width: 240 }}
                    />
                    <Button
                        disabled={allVisibleBranchIds.length === 0 || allBranchesExpanded}
                        onClick={() => updateExpandedKeys(allVisibleBranchIds)}
                    >
                        Expand all
                    </Button>
                    <Button disabled={expandedRowKeys.length === 0} onClick={() => updateExpandedKeys([])}>
                        Collapse all
                    </Button>
                    <Popover content={viewSettingsContent} trigger="click" placement="bottomRight">
                        <Button icon={<SettingOutlined />}>View</Button>
                    </Popover>
                </Flex>
            </Flex>

            <Card variant="outlined" styles={{ body: { padding: 0 } }} className={styles.tableCard}>
                {isDesktop ? (
                    <Splitter
                        orientation="horizontal"
                        onResize={(sizes) => {
                            if (selectedEntry && sizes[1] && sizes[1] > 0) {
                                setInspectorSize(sizes[1]);
                            }
                        }}
                    >
                        <Splitter.Panel min={320}>{tableNode}</Splitter.Panel>
                        <Splitter.Panel
                            size={selectedEntry ? inspectorSize : 0}
                            min={selectedEntry ? 260 : 0}
                            max={selectedEntry ? 440 : 0}
                            resizable={Boolean(selectedEntry)}
                        >
                            {selectedEntry ? <div className={styles.inspectorPanel}>{inspectorBody}</div> : null}
                        </Splitter.Panel>
                    </Splitter>
                ) : (
                    <>
                        {tableNode}
                        <Drawer
                            placement="right"
                            size="default"
                            getContainer={false}
                            destroyOnHidden
                            title="Location Details"
                            open={Boolean(selectedEntry)}
                            onClose={() => setSelectedId(null)}
                        >
                            {inspectorBody}
                        </Drawer>
                    </>
                )}
            </Card>
        </div>
    );
};
