import { useMemo, useState } from 'react';
import {
    App,
    Button,
    Card,
    Col,
    Dropdown,
    Flex,
    Progress,
    Row,
    Segmented,
    Statistic,
    Switch,
    Table,
    Tag,
    Typography,
    theme,
} from 'antd';
import type { MenuProps, TableColumnsType } from 'antd';
import { createStyles } from 'antd-style';
import {
    AppstoreOutlined,
    ClusterOutlined,
    DashboardOutlined,
    DownloadOutlined,
    EnvironmentOutlined,
    PlusOutlined,
    SettingOutlined,
    TeamOutlined,
} from '@ant-design/icons';
import { useThemeSettings } from '../../theme/useThemeSettings';
import { WorkplaceNavigationShell } from './WorkplaceNavigationShell';
import type { NavNode } from './WorkplaceNavigationShell';

type ViewportMode = 'desktop' | 'mobile';

interface PageSummary {
    title: string;
    subtitle: string;
    primaryLabel: string;
    metrics: readonly [
        { label: string; value: string; delta: string },
        { label: string; value: string; delta: string },
        { label: string; value: string; delta: string },
    ];
    rows: readonly ActivityRow[];
}

interface ActivityRow {
    id: string;
    name: string;
    location: string;
    utilizationPct: number;
    status: 'Healthy' | 'Attention';
}

const APP_LAUNCHER_ITEMS: MenuProps['items'] = [
    { key: 'workplace-portal', label: 'Workplace Portal' },
    { key: 'space-analytics', label: 'Space Analytics' },
    { key: 'visitor-desk', label: 'Visitor Desk' },
    { key: 'service-hub', label: 'Service Hub' },
];

const WORKPLACE_NAV_ITEMS: NavNode[] = [
    {
        key: 'overview',
        label: 'Overview',
        icon: <DashboardOutlined />,
    },
    {
        key: 'spaces',
        label: 'Spaces',
        icon: <EnvironmentOutlined />,
        children: [
            { key: 'space-explorer', label: 'Space Explorer' },
            {
                key: 'locations',
                label: 'Locations',
                children: [
                    { key: 'buildings', label: 'Buildings' },
                    { key: 'floors', label: 'Floors' },
                    { key: 'rooms-desks', label: 'Rooms & Desks' },
                ],
            },
            { key: 'floor-plans', label: 'Floor Plans' },
            { key: 'amenities', label: 'Amenities' },
        ],
    },
    {
        key: 'devices',
        label: 'Devices',
        icon: <ClusterOutlined />,
        children: [
            { key: 'all-devices', label: 'All Devices' },
            { key: 'devices-by-location', label: 'Devices by Location' },
            { key: 'health-rules', label: 'Health Rules' },
        ],
    },
    {
        key: 'directory',
        label: 'Directory',
        icon: <TeamOutlined />,
        dividerAfter: true,
        children: [
            { key: 'people', label: 'People' },
            { key: 'access-groups', label: 'Access Groups' },
        ],
    },
    {
        key: 'settings',
        label: 'Settings',
        icon: <SettingOutlined />,
    },
];

const PAGE_SUMMARIES: Readonly<Record<string, PageSummary>> = {
    overview: {
        title: 'Portfolio Overview',
        subtitle: 'Live occupancy, environmental comfort, and active space demand across 4 campuses.',
        primaryLabel: 'Create report',
        metrics: [
            { label: 'Active occupancy', value: '68%', delta: '+6% vs last week' },
            { label: 'Bookable rooms ready', value: '142 / 148', delta: '96% online' },
            { label: 'Connected sensors', value: '1,284', delta: '3 under maintenance' },
        ],
        rows: [
            { id: '1', name: 'Central Campus · Building A', location: 'North Europe', utilizationPct: 78, status: 'Healthy' },
            { id: '2', name: 'Central Campus · Building B', location: 'North Europe', utilizationPct: 64, status: 'Healthy' },
            { id: '3', name: 'Harbor Campus · West Wing', location: 'North Europe', utilizationPct: 86, status: 'Attention' },
        ],
    },
    'space-explorer': {
        title: 'Space Explorer',
        subtitle: 'Compare capacity, neighborhood allocation, and peak attendance by floorplate.',
        primaryLabel: 'Add zone',
        metrics: [
            { label: 'Total floor area', value: '38,400 m²', delta: '14 active floors' },
            { label: 'Team neighborhoods', value: '26', delta: '100% mapped' },
            { label: 'Peak day utilization', value: '82%', delta: 'Tuesday 10:30' },
        ],
        rows: [
            { id: '1', name: 'Floor 2 · Product Studio', location: 'Building A', utilizationPct: 84, status: 'Healthy' },
            { id: '2', name: 'Floor 3 · Engineering Wing', location: 'Building A', utilizationPct: 71, status: 'Healthy' },
            { id: '3', name: 'Floor 1 · Client Briefing Suite', location: 'Building B', utilizationPct: 91, status: 'Attention' },
        ],
    },
    buildings: {
        title: 'Buildings',
        subtitle: 'Manage building operating hours, gross area, and regional assignments.',
        primaryLabel: 'Add building',
        metrics: [
            { label: 'Managed buildings', value: '6', delta: '2 campuses' },
            { label: 'Total capacity', value: '2,460', delta: '1,920 desks' },
            { label: 'Avg daily check-ins', value: '1,540', delta: '+4% month over month' },
        ],
        rows: [
            { id: '1', name: 'Building A · Atrium', location: 'Central Campus', utilizationPct: 76, status: 'Healthy' },
            { id: '2', name: 'Building B · Annex', location: 'Central Campus', utilizationPct: 62, status: 'Healthy' },
            { id: '3', name: 'Harbor House', location: 'Harbor Campus', utilizationPct: 81, status: 'Healthy' },
        ],
    },
    floors: {
        title: 'Floors',
        subtitle: 'Floor-level workstation counts, collaboration ratios, and restocking schedules.',
        primaryLabel: 'Add floor',
        metrics: [
            { label: 'Active floors', value: '18', delta: '1 in refurbishment' },
            { label: 'Desk-to-room ratio', value: '11 : 1', delta: 'Within target' },
            { label: 'Avg peak load', value: '74%', delta: 'Balanced across wings' },
        ],
        rows: [
            { id: '1', name: 'Floor 1 · Reception & Commons', location: 'Building A', utilizationPct: 69, status: 'Healthy' },
            { id: '2', name: 'Floor 2 · North & South Wings', location: 'Building A', utilizationPct: 83, status: 'Healthy' },
            { id: '3', name: 'Floor 4 · Quiet Library Zone', location: 'Building B', utilizationPct: 89, status: 'Attention' },
        ],
    },
    'rooms-desks': {
        title: 'Rooms & Desks',
        subtitle: 'Bookable meeting rooms, focus pods, and hot-desk inventory.',
        primaryLabel: 'Add space',
        metrics: [
            { label: 'Meeting rooms', value: '148', delta: '12 AV-equipped boardrooms' },
            { label: 'Flex workstations', value: '1,920', delta: '74% reserved today' },
            { label: 'No-show recovery', value: '19%', delta: 'Auto-released after 15m' },
        ],
        rows: [
            { id: '1', name: 'Boardroom 2.01 · Horizon', location: 'Building A · Floor 2', utilizationPct: 88, status: 'Attention' },
            { id: '2', name: 'Collaboration Hub 2.04', location: 'Building A · Floor 2', utilizationPct: 72, status: 'Healthy' },
            { id: '3', name: 'Focus Pod Cluster East', location: 'Building B · Floor 1', utilizationPct: 65, status: 'Healthy' },
        ],
    },
};

const ACTIVITY_COLUMNS: TableColumnsType<ActivityRow> = [
    {
        title: 'Area',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: 'Campus',
        dataIndex: 'location',
        key: 'location',
    },
    {
        title: 'Utilization',
        dataIndex: 'utilizationPct',
        key: 'utilizationPct',
        width: 180,
        render: (_val: unknown, record) => <Progress percent={record.utilizationPct} size="small" />,
    },
    {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        width: 120,
        render: (_val: unknown, record) => (
            <Tag color={record.status === 'Healthy' ? 'success' : 'warning'} variant="filled">
                {record.status}
            </Tag>
        ),
    },
];

const buildFallbackSummary = (key: string): PageSummary => {
    const label = key
        .split('-')
        .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
        .join(' ');
    return {
        title: label,
        subtitle: `Operational configuration and live workplace telemetry for ${label.toLowerCase()}.`,
        primaryLabel: `New ${label.toLowerCase()} item`,
        metrics: [
            { label: 'Configured records', value: '84', delta: 'Synced 2m ago' },
            { label: 'Active policies', value: '12', delta: 'All checks passing' },
            { label: 'Weekly activity', value: '94%', delta: '+3% vs prior period' },
        ],
        rows: [
            { id: '1', name: `${label} · North Europe`, location: 'Central Campus', utilizationPct: 75, status: 'Healthy' },
            { id: '2', name: `${label} · Harbor Wing`, location: 'Harbor Campus', utilizationPct: 61, status: 'Healthy' },
            { id: '3', name: `${label} · East Annex`, location: 'Central Campus', utilizationPct: 87, status: 'Attention' },
        ],
    };
};

const useStyles = createStyles(({ token, css }) => ({
    toolbarCard: css`
        margin-bottom: ${token.margin}px;
    `,
    previewFrame: css`
        height: 560px;
        border: 1px solid ${token.colorBorderSecondary};
        border-radius: ${token.borderRadiusLG}px;
        overflow: hidden;
        box-shadow: ${token.boxShadowTertiary};
    `,
    fullBleedCanvas: css`
        height: 100%;
        min-height: 460px;
        padding: ${token.paddingLG}px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        background-color: ${token.colorBgLayout};
        background-image:
            linear-gradient(to right, ${token.colorSplit} 1px, transparent 1px),
            linear-gradient(to bottom, ${token.colorSplit} 1px, transparent 1px);
        background-size: 28px 28px;
    `,
    floorplateZone: css`
        padding: ${token.padding}px;
        border-radius: ${token.borderRadius}px;
        border: 1px solid ${token.colorPrimaryBorder};
        background: ${token.colorPrimaryBg};
    `,
}));

export const AppShellPlayground = () => {
    const { token } = theme.useToken();
    const { styles } = useStyles();
    const { message } = App.useApp();
    const { colorMode, setColorMode } = useThemeSettings();

    const [activeKey, setActiveKey] = useState('buildings');
    const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');
    const [fullBleed, setFullBleed] = useState(false);
    const [hideBreadcrumbs, setHideBreadcrumbs] = useState(false);

    const pageSummary = useMemo(
        () => PAGE_SUMMARIES[activeKey] ?? buildFallbackSummary(activeKey),
        [activeKey],
    );

    const appLauncher = (
        <Dropdown
            menu={{
                items: APP_LAUNCHER_ITEMS,
                onClick: ({ key }) => message.info(`Switched app target: ${key}`),
            }}
            trigger={['click']}
            placement="bottomRight"
        >
            <Button type="text" size="small" icon={<AppstoreOutlined />} aria-label="Open app launcher" />
        </Dropdown>
    );

    return (
        <Flex vertical>
            <Card size="small" variant="outlined" className={styles.toolbarCard}>
                <Flex align="center" justify="space-between" gap="middle" wrap>
                    <Segmented<ViewportMode>
                        value={viewportMode}
                        onChange={setViewportMode}
                        options={[
                            { label: 'Desktop', value: 'desktop' },
                            { label: 'Mobile drawer', value: 'mobile' },
                        ]}
                    />

                    <Flex align="center" gap="large" wrap>
                        <Flex align="center" gap={token.marginXS}>
                            <Switch size="small" checked={fullBleed} onChange={setFullBleed} />
                            <Typography.Text>Full-bleed canvas</Typography.Text>
                        </Flex>
                        <Flex align="center" gap={token.marginXS}>
                            <Switch
                                size="small"
                                checked={hideBreadcrumbs}
                                disabled={fullBleed}
                                onChange={setHideBreadcrumbs}
                            />
                            <Typography.Text type={fullBleed ? 'secondary' : undefined}>
                                Hide breadcrumbs
                            </Typography.Text>
                        </Flex>
                    </Flex>
                </Flex>
            </Card>

            <div className={styles.previewFrame}>
                <WorkplaceNavigationShell
                    items={WORKPLACE_NAV_ITEMS}
                    activeKey={activeKey}
                    onNavigate={setActiveKey}
                    appName="Workplace Portal"
                    userName="Alex Morgan"
                    colorMode={colorMode}
                    onColorModeChange={setColorMode}
                    onUserAction={(action) =>
                        message.info(action === 'profile' ? 'Opened user profile' : 'Signed out of demo session')
                    }
                    headerExtra={appLauncher}
                    mobileView={viewportMode === 'mobile'}
                    fullBleed={fullBleed}
                    hideBreadcrumbs={hideBreadcrumbs}
                    breadcrumbActions={
                        <>
                            <Button size="small" icon={<DownloadOutlined />}>
                                Export
                            </Button>
                            <Button type="primary" size="small" icon={<PlusOutlined />}>
                                {pageSummary.primaryLabel}
                            </Button>
                        </>
                    }
                >
                    {fullBleed ? (
                        <div className={styles.fullBleedCanvas}>
                            <Flex align="center" justify="space-between" gap="small" wrap>
                                <Card size="small" variant="outlined">
                                    <Flex align="center" gap="small">
                                        <Tag color="processing" variant="filled">
                                            Full-bleed floorplate canvas
                                        </Tag>
                                        <Typography.Text strong>{pageSummary.title}</Typography.Text>
                                    </Flex>
                                </Card>
                                <Card size="small" variant="outlined">
                                    <Typography.Text type="secondary" style={{ fontSize: token.fontSizeSM }}>
                                        Close the section panel to test the flush reopen tab
                                    </Typography.Text>
                                </Card>
                            </Flex>

                            <Row gutter={[16, 16]}>
                                <Col xs={24} md={8}>
                                    <div className={styles.floorplateZone}>
                                        <Typography.Text strong>North Collaboration Wing</Typography.Text>
                                        <div>
                                            <Typography.Text type="secondary">
                                                36 workstations · 78% occupied
                                            </Typography.Text>
                                        </div>
                                    </div>
                                </Col>
                                <Col xs={24} md={8}>
                                    <div className={styles.floorplateZone}>
                                        <Typography.Text strong>Central Atrium Commons</Typography.Text>
                                        <div>
                                            <Typography.Text type="secondary">
                                                6 meeting rooms · 5 active bookings
                                            </Typography.Text>
                                        </div>
                                    </div>
                                </Col>
                                <Col xs={24} md={8}>
                                    <div className={styles.floorplateZone}>
                                        <Typography.Text strong>Quiet Focus Library</Typography.Text>
                                        <div>
                                            <Typography.Text type="secondary">
                                                18 focus pods · 22°C optimal
                                            </Typography.Text>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    ) : (
                        <Flex vertical gap="middle">
                            <div>
                                <Typography.Title level={4} style={{ margin: 0 }}>
                                    {pageSummary.title}
                                </Typography.Title>
                                <Typography.Text type="secondary">{pageSummary.subtitle}</Typography.Text>
                            </div>

                            <Row gutter={[12, 12]}>
                                {pageSummary.metrics.map((metric) => (
                                    <Col xs={24} md={8} key={metric.label}>
                                        <Card size="small" variant="outlined">
                                            <Statistic title={metric.label} value={metric.value} />
                                            <Typography.Text
                                                type="secondary"
                                                style={{ fontSize: token.fontSizeSM }}
                                            >
                                                {metric.delta}
                                            </Typography.Text>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>

                            <Card
                                size="small"
                                variant="outlined"
                                title="Live Location Breakdown"
                                styles={{ body: { padding: 0 } }}
                            >
                                <Table<ActivityRow>
                                    rowKey="id"
                                    size="small"
                                    pagination={false}
                                    columns={ACTIVITY_COLUMNS}
                                    dataSource={[...pageSummary.rows]}
                                />
                            </Card>
                        </Flex>
                    )}
                </WorkplaceNavigationShell>
            </div>
        </Flex>
    );
};
