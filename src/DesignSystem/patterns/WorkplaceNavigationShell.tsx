import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import {
    Breadcrumb,
    Button,
    ConfigProvider,
    Drawer,
    Dropdown,
    Flex,
    Grid,
    Layout,
    Menu,
    Typography,
    theme,
} from 'antd';
import type { BreadcrumbProps, MenuProps } from 'antd';
import { createStyles } from 'antd-style';
import {
    ArrowLeftOutlined,
    BulbOutlined,
    CheckOutlined,
    HomeOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuOutlined,
    MenuUnfoldOutlined,
    RightOutlined,
    UserOutlined,
} from '@ant-design/icons';

export type ShellColorMode = 'light' | 'dark' | 'system';
export type UserMenuAction = 'profile' | 'sign-out';

export interface NavNode {
    key: string;
    label: string;
    icon?: ReactNode;
    children?: NavNode[];
    dividerAfter?: boolean;
}

export interface WorkplaceNavigationShellProps {
    items: NavNode[];
    activeKey: string;
    onNavigate: (key: string) => void;
    appName?: string;
    userName?: string;
    colorMode?: ShellColorMode;
    onColorModeChange?: (mode: ShellColorMode) => void;
    onUserAction?: (action: UserMenuAction) => void;
    headerExtra?: ReactNode;
    fullBleed?: boolean;
    hideBreadcrumbs?: boolean;
    mobileView?: boolean;
    breadcrumbActions?: ReactNode;
    children?: ReactNode;
    height?: number | string;
}

type MenuItem = NonNullable<MenuProps['items']>[number];
type BreadcrumbItem = NonNullable<BreadcrumbProps['items']>[number];
type MenuBuildVariant = 'flat' | 'nested' | 'mobileRoot';

const RAIL_COLLAPSED_WIDTH = 56;
const RAIL_EXPANDED_WIDTH = 240;
const SECTION_PANEL_WIDTH = 256;
const HEADER_HEIGHT = 48;
const PANEL_HEADER_HEIGHT = 40;
const MENU_ICON_SIZE = 16;

const COLOR_MODE_OPTIONS: readonly { mode: ShellColorMode; label: string }[] = [
    { mode: 'light', label: 'Light' },
    { mode: 'dark', label: 'Dark' },
    { mode: 'system', label: 'System' },
];

const isShellColorMode = (value: string): value is ShellColorMode =>
    value === 'light' || value === 'dark' || value === 'system';

const findTrail = (nodes: readonly NavNode[], targetKey: string): NavNode[] | null => {
    for (const node of nodes) {
        if (node.key === targetKey) {
            return [node];
        }
        if (node.children && node.children.length > 0) {
            const childTrail = findTrail(node.children, targetKey);
            if (childTrail) {
                return [node, ...childTrail];
            }
        }
    }
    return null;
};

const findFirstLeafKey = (node: NavNode): string =>
    node.children && node.children.length > 0 ? findFirstLeafKey(node.children[0]) : node.key;

const buildMenuItems = (nodes: readonly NavNode[], variant: MenuBuildVariant): NonNullable<MenuProps['items']> =>
    nodes.flatMap((node): MenuItem[] => {
        const children = node.children && node.children.length > 0 ? node.children : undefined;
        const item: MenuItem = {
            key: node.key,
            icon: node.icon,
            label: node.label,
            ...(variant === 'nested' && children ? { children: buildMenuItems(children, 'nested') } : {}),
            ...(variant === 'mobileRoot' && children ? { extra: <RightOutlined style={{ fontSize: 11 }} /> } : {}),
        };
        return node.dividerAfter ? [item, { type: 'divider', key: `${node.key}-divider` }] : [item];
    });

const useStyles = createStyles(({ token, css }) => ({
    shellRoot: css`
        position: relative;
        overflow: hidden;
        background: ${token.colorBgLayout};
    `,
    header: css`
        height: ${HEADER_HEIGHT}px;
        line-height: normal;
        padding-inline: ${token.paddingSM}px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: ${token.colorBgContainer};
        border-bottom: 1px solid ${token.colorSplit};
        flex: none;
    `,
    brandMark: css`
        width: 22px;
        height: 22px;
        border-radius: ${token.borderRadiusSM}px;
        background: ${token.colorPrimary};
        color: ${token.colorTextLightSolid};
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
    `,
    siderColumn: css`
        height: 100%;
        display: flex;
        flex-direction: column;
        background: ${token.colorBgContainer};
        border-inline-end: 1px solid ${token.colorSplit};
    `,
    siderMenuScroll: css`
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overflow-x: hidden;
    `,
    menuReset: css`
        && {
            border-inline-end: none;
            width: 100%;
        }
    `,
    panelTopZone: css`
        padding-top: ${(HEADER_HEIGHT - PANEL_HEADER_HEIGHT) / 2}px;
        border-inline-end: 1px solid ${token.colorSplit};
        background: ${token.colorBgContainer};
        flex: none;
    `,
    panelHeaderBar: css`
        height: ${PANEL_HEADER_HEIGHT}px;
        padding-inline: ${token.padding}px;
        border-bottom: 1px solid ${token.colorSplit};
    `,
    panelMenuZone: css`
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overflow-x: hidden;
        border-inline-end: 1px solid ${token.colorSplit};
        background: ${token.colorBgContainer};
    `,
    edgeAnchor: css`
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        flex: none;
    `,
    edgeTab: css`
        position: absolute;
        inset-inline-start: 0;
        top: 50%;
        transform: translateY(-50%);
        width: ${token.fontSizeSM}px;
        height: ${token.controlHeightSM}px;
        padding: 0;
        border: none;
        border-radius: ${token.borderRadiusXS}px;
        background: ${token.colorFill};
        color: ${token.colorTextSecondary};
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition:
            background-color ${token.motionDurationFast},
            color ${token.motionDurationFast};

        &:hover {
            background: ${token.colorFillSecondary};
            color: ${token.colorText};
        }

        &:focus-visible {
            outline: ${token.lineWidthFocus}px solid ${token.colorPrimaryBorder};
            outline-offset: 1px;
        }
    `,
    content: css`
        display: flex;
        flex-direction: column;
        min-width: 0;
        min-height: 0;
        overflow-y: auto;
        background: ${token.colorFillQuaternary};
    `,
    breadcrumbBand: css`
        min-height: ${HEADER_HEIGHT}px;
        flex: none;
    `,
    canvasBody: css`
        flex: 1;
        min-height: 0;
    `,
    mobileDrillHeader: css`
        padding: ${token.paddingXS}px ${token.paddingSM}px;
        border-bottom: 1px solid ${token.colorSplit};
    `,
}));

export const WorkplaceNavigationShell = ({
    items,
    activeKey,
    onNavigate,
    appName = 'Workplace Portal',
    userName = 'Alex Morgan',
    colorMode,
    onColorModeChange,
    onUserAction,
    headerExtra,
    fullBleed = false,
    hideBreadcrumbs = false,
    mobileView,
    breadcrumbActions,
    children,
    height = '100%',
}: WorkplaceNavigationShellProps) => {
    const { token } = theme.useToken();
    const { styles } = useStyles();
    const screens = Grid.useBreakpoint();
    const isMobile = mobileView ?? screens.md === false;

    const [fallbackColorMode, setFallbackColorMode] = useState<ShellColorMode>('light');
    const resolvedColorMode = colorMode ?? fallbackColorMode;

    const trail = useMemo(() => {
        const matched = findTrail(items, activeKey);
        if (matched) {
            return matched;
        }
        if (items.length > 0) {
            const fallbackKey = findFirstLeafKey(items[0]);
            return findTrail(items, fallbackKey) ?? [items[0]];
        }
        return [];
    }, [items, activeKey]);

    const topSection = trail[0];
    const topSectionKey = topSection?.key;
    const hasPanel = Boolean(topSection?.children && topSection.children.length > 0);
    const ancestorKeys = useMemo(() => trail.slice(1, -1).map((node) => node.key), [trail]);

    const [prevSectionKey, setPrevSectionKey] = useState(topSectionKey);
    const [prevHasPanel, setPrevHasPanel] = useState(hasPanel);
    const [railCollapsed, setRailCollapsed] = useState(hasPanel);
    const [panelOpen, setPanelOpen] = useState(true);

    if (prevSectionKey !== topSectionKey || prevHasPanel !== hasPanel) {
        setPrevSectionKey(topSectionKey);
        setPrevHasPanel(hasPanel);
        setRailCollapsed(hasPanel);
        setPanelOpen(true);
    }

    const [prevActiveKey, setPrevActiveKey] = useState(activeKey);
    const [sectionOpenKeys, setSectionOpenKeys] = useState<string[]>(ancestorKeys);

    if (prevActiveKey !== activeKey) {
        setPrevActiveKey(activeKey);
        setSectionOpenKeys((prev) => Array.from(new Set([...prev, ...ancestorKeys])));
    }

    const [prevIsMobile, setPrevIsMobile] = useState(isMobile);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileSectionKey, setMobileSectionKey] = useState<string | null>(null);

    if (prevIsMobile !== isMobile) {
        setPrevIsMobile(isMobile);
        setMobileOpen(false);
    }

    const showPanel = hasPanel && panelOpen;
    const showBreadcrumbs = !fullBleed && !hideBreadcrumbs;
    const showEdgeReopen = hasPanel && !panelOpen && !showBreadcrumbs;

    const topNodeMap = useMemo(() => new Map(items.map((node) => [node.key, node])), [items]);
    const topRailItems = useMemo(() => buildMenuItems(items, 'flat'), [items]);
    const sectionItems = useMemo(
        () => (topSection?.children ? buildMenuItems(topSection.children, 'nested') : []),
        [topSection],
    );

    const mobileSection = mobileSectionKey ? topNodeMap.get(mobileSectionKey) : undefined;
    const mobileRootItems = useMemo(() => buildMenuItems(items, 'mobileRoot'), [items]);
    const mobileSectionItems = useMemo(
        () => (mobileSection?.children ? buildMenuItems(mobileSection.children, 'nested') : []),
        [mobileSection],
    );

    const railInlineIndent = RAIL_COLLAPSED_WIDTH / 2 - token.marginXXS - MENU_ICON_SIZE / 2;

    const handleToggleHeaderMenu = () => {
        if (isMobile) {
            setMobileSectionKey(hasPanel && topSection ? topSection.key : null);
            setMobileOpen((prev) => !prev);
            return;
        }
        setRailCollapsed((prev) => !prev);
    };

    const handleSelectTopRail = (key: string) => {
        const targetTop = topNodeMap.get(key);
        if (!targetTop) {
            return;
        }
        if (targetTop.children && targetTop.children.length > 0) {
            setPanelOpen(true);
            if (topSectionKey !== targetTop.key) {
                onNavigate(findFirstLeafKey(targetTop));
            }
            return;
        }
        onNavigate(targetTop.key);
    };

    const userMenuItems: MenuProps['items'] = useMemo(
        () => [
            {
                key: 'profile',
                icon: <UserOutlined />,
                label: 'Profile',
            },
            {
                key: 'appearance',
                icon: <BulbOutlined />,
                label: 'Appearance',
                children: COLOR_MODE_OPTIONS.map((option) => ({
                    key: `mode:${option.mode}`,
                    label: option.label,
                    extra:
                        resolvedColorMode === option.mode ? (
                            <CheckOutlined style={{ color: token.colorPrimary }} />
                        ) : undefined,
                })),
            },
            { type: 'divider' },
            {
                key: 'sign-out',
                icon: <LogoutOutlined />,
                label: 'Sign out',
            },
        ],
        [resolvedColorMode, token.colorPrimary],
    );

    const handleUserMenuClick: MenuProps['onClick'] = ({ key }) => {
        if (key === 'profile' || key === 'sign-out') {
            onUserAction?.(key);
            return;
        }
        if (key.startsWith('mode:')) {
            const candidate = key.slice('mode:'.length);
            if (isShellColorMode(candidate)) {
                setFallbackColorMode(candidate);
                onColorModeChange?.(candidate);
            }
        }
    };

    const breadcrumbItems: BreadcrumbItem[] = useMemo(() => {
        const rootTarget = items[0] ? findFirstLeafKey(items[0]) : activeKey;
        const crumbs: BreadcrumbItem[] = [
            {
                key: 'home',
                href: '#home',
                title: <HomeOutlined />,
                onClick: (event) => {
                    event.preventDefault();
                    onNavigate(rootTarget);
                },
            },
        ];

        trail.forEach((node, index) => {
            const isLast = index === trail.length - 1;
            if (isLast) {
                crumbs.push({ key: node.key, title: node.label });
                return;
            }
            const targetLeaf = findFirstLeafKey(node);
            crumbs.push({
                key: node.key,
                href: `#${node.key}`,
                title: node.label,
                onClick: (event) => {
                    event.preventDefault();
                    onNavigate(targetLeaf);
                },
            });
        });

        return crumbs;
    }, [items, activeKey, trail, onNavigate]);

    const contentPadding = fullBleed
        ? 0
        : hideBreadcrumbs
          ? token.padding
          : `0 ${token.padding}px ${token.padding}px`;

    return (
        <Layout className={styles.shellRoot} style={{ height }}>
            <Layout.Header className={styles.header}>
                <Flex align="center" gap="small">
                    <Button
                        type="text"
                        size="small"
                        icon={<MenuOutlined />}
                        aria-label="Toggle navigation"
                        onClick={handleToggleHeaderMenu}
                    />
                    <span className={styles.brandMark} aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <rect x="1" y="1" width="4" height="4" rx="1" fill="currentColor" />
                            <rect x="7" y="1" width="4" height="4" rx="1" fill="currentColor" opacity="0.72" />
                            <rect x="1" y="7" width="4" height="4" rx="1" fill="currentColor" opacity="0.72" />
                            <rect x="7" y="7" width="4" height="4" rx="1" fill="currentColor" />
                        </svg>
                    </span>
                    <Typography.Text strong>{appName}</Typography.Text>
                </Flex>

                <Flex align="center" gap={token.marginXS}>
                    {headerExtra}
                    <Dropdown
                        menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
                        trigger={['click']}
                        placement="bottomRight"
                    >
                        <Button type="text" size="small" icon={<UserOutlined />} aria-label={userName}>
                            {!isMobile ? userName : null}
                        </Button>
                    </Dropdown>
                </Flex>
            </Layout.Header>

            <Layout style={{ minHeight: 0, flex: 1 }}>
                {!isMobile ? (
                    <>
                        <Layout.Sider
                            theme="light"
                            collapsed={railCollapsed}
                            collapsedWidth={RAIL_COLLAPSED_WIDTH}
                            width={RAIL_EXPANDED_WIDTH}
                            trigger={null}
                        >
                            <div className={styles.siderColumn}>
                                <div className={styles.siderMenuScroll}>
                                    <ConfigProvider
                                        theme={{
                                            components: {
                                                Menu: {
                                                    collapsedWidth: RAIL_COLLAPSED_WIDTH,
                                                },
                                            },
                                        }}
                                    >
                                        <Menu
                                            mode="inline"
                                            theme="light"
                                            className={styles.menuReset}
                                            inlineIndent={railInlineIndent}
                                            selectedKeys={topSectionKey ? [topSectionKey] : []}
                                            items={topRailItems}
                                            onClick={({ key }) => handleSelectTopRail(key)}
                                        />
                                    </ConfigProvider>
                                </div>
                            </div>
                        </Layout.Sider>

                        {showPanel && topSection ? (
                            <Layout.Sider
                                theme="light"
                                width={SECTION_PANEL_WIDTH}
                                trigger={null}
                                style={{ background: token.colorBgContainer }}
                            >
                                <Flex vertical style={{ height: '100%' }}>
                                    <div className={styles.panelTopZone}>
                                        <Flex
                                            align="center"
                                            justify="space-between"
                                            className={styles.panelHeaderBar}
                                        >
                                            <Typography.Text strong ellipsis>
                                                {topSection.label}
                                            </Typography.Text>
                                            <Button
                                                type="text"
                                                size="small"
                                                icon={<MenuFoldOutlined />}
                                                aria-label="Close section panel"
                                                onClick={() => setPanelOpen(false)}
                                            />
                                        </Flex>
                                    </div>
                                    <div className={styles.panelMenuZone}>
                                        <ConfigProvider
                                            theme={{
                                                components: {
                                                    Menu: {
                                                        itemMarginBlock: 0,
                                                        itemPaddingInline: token.paddingXS,
                                                    },
                                                },
                                            }}
                                        >
                                            <Menu
                                                mode="inline"
                                                theme="light"
                                                className={styles.menuReset}
                                                inlineIndent={token.padding}
                                                selectedKeys={[activeKey]}
                                                openKeys={sectionOpenKeys}
                                                onOpenChange={setSectionOpenKeys}
                                                items={sectionItems}
                                                onClick={({ key }) => onNavigate(key)}
                                            />
                                        </ConfigProvider>
                                    </div>
                                </Flex>
                            </Layout.Sider>
                        ) : null}

                        {showEdgeReopen ? (
                            <div
                                className={styles.edgeAnchor}
                                style={{
                                    flexBasis: fullBleed ? token.fontSizeSM : 0,
                                    width: fullBleed ? token.fontSizeSM : 0,
                                }}
                            >
                                <button
                                    type="button"
                                    className={styles.edgeTab}
                                    aria-label="Reopen section panel"
                                    onClick={() => setPanelOpen(true)}
                                >
                                    <RightOutlined style={{ fontSize: 10 }} />
                                </button>
                            </div>
                        ) : null}
                    </>
                ) : null}

                <Layout.Content className={styles.content} style={{ padding: contentPadding }}>
                    {showBreadcrumbs ? (
                        <Flex
                            align="center"
                            justify="space-between"
                            gap="small"
                            wrap
                            className={styles.breadcrumbBand}
                        >
                            <Flex align="center" gap="small">
                                {!isMobile && hasPanel && !panelOpen ? (
                                    <Button
                                        size="small"
                                        icon={<MenuUnfoldOutlined />}
                                        aria-label="Open section navigation"
                                        onClick={() => setPanelOpen(true)}
                                    />
                                ) : null}
                                <Breadcrumb items={breadcrumbItems} />
                            </Flex>
                            {breadcrumbActions ? (
                                <Flex align="center" gap={token.marginXS}>
                                    {breadcrumbActions}
                                </Flex>
                            ) : null}
                        </Flex>
                    ) : null}

                    <div className={styles.canvasBody}>{children}</div>
                </Layout.Content>
            </Layout>

            <Drawer
                placement="left"
                size="default"
                destroyOnHidden
                getContainer={false}
                title={appName}
                open={isMobile && mobileOpen}
                onClose={() => setMobileOpen(false)}
                styles={{ body: { padding: 0 } }}
            >
                {mobileSection && mobileSection.children && mobileSection.children.length > 0 ? (
                    <Flex vertical style={{ height: '100%' }}>
                        <Flex align="center" justify="space-between" className={styles.mobileDrillHeader}>
                            <Button
                                type="text"
                                size="small"
                                icon={<ArrowLeftOutlined />}
                                onClick={() => setMobileSectionKey(null)}
                            >
                                All sections
                            </Button>
                            <Typography.Text strong>{mobileSection.label}</Typography.Text>
                        </Flex>
                        <div className={styles.siderMenuScroll}>
                            <Menu
                                mode="inline"
                                theme="light"
                                className={styles.menuReset}
                                inlineIndent={token.padding}
                                selectedKeys={[activeKey]}
                                defaultOpenKeys={ancestorKeys}
                                items={mobileSectionItems}
                                onClick={({ key }) => {
                                    onNavigate(key);
                                    setMobileOpen(false);
                                }}
                            />
                        </div>
                    </Flex>
                ) : (
                    <Menu
                        mode="inline"
                        theme="light"
                        className={styles.menuReset}
                        selectedKeys={topSectionKey ? [topSectionKey] : []}
                        items={mobileRootItems}
                        onClick={({ key }) => {
                            const clicked = topNodeMap.get(key);
                            if (!clicked) {
                                return;
                            }
                            if (clicked.children && clicked.children.length > 0) {
                                setMobileSectionKey(clicked.key);
                                return;
                            }
                            onNavigate(clicked.key);
                            setMobileOpen(false);
                        }}
                    />
                )}
            </Drawer>
        </Layout>
    );
};
