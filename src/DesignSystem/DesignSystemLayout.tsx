import { useEffect, useMemo, useRef, useState } from 'react';
import { Button, Drawer, Empty, Flex, Grid, Input, Menu } from 'antd';
import type { MenuProps } from 'antd';
import {
    AppstoreOutlined,
    BlockOutlined,
    MenuOutlined,
    ReadOutlined,
    SearchOutlined,
} from '@ant-design/icons';
import { Outlet, useLocation, useNavigate, useParams } from 'react-router';
import { Path } from '../router/paths';
import { ThemeControls } from '../theme/ThemeControls';
import { CopyButton } from './CopyButton';
import { CATALOG_PAGES } from './catalog';
import type { CatalogGroup, CatalogPage } from './catalog.types';
import { LOVABLE_SETUP_PROMPT } from './lovablePrompt';
import { useDesignSystemStyles } from './useDesignSystemStyles';

const CATALOG_GROUPS: readonly CatalogGroup[] = ['Foundation', 'Workplace patterns', 'Base components'];

interface SearchHit {
    key: string;
    to: string;
    title: string;
    meta: string;
}

const pageIcon = (kind: CatalogPage['kind']) => {
    switch (kind) {
        case 'setup':
            return <ReadOutlined />;
        case 'pattern':
            return <BlockOutlined />;
        case 'category':
            return <AppstoreOutlined />;
        default: {
            const _exhaustive: never = kind;
            return _exhaustive;
        }
    }
};

const safeDecodeHash = (hash: string): string => {
    const raw = hash.slice(1);
    try {
        return decodeURIComponent(raw);
    } catch {
        return raw;
    }
};

export const DesignSystemLayout = () => {
    const { styles } = useDesignSystemStyles();
    const screens = Grid.useBreakpoint();
    const navigate = useNavigate();
    const { pathname, hash, key: locationKey } = useLocation();
    const { slug } = useParams();

    const [query, setQuery] = useState('');
    const [drawerOpen, setDrawerOpen] = useState(false);
    const scrollerRef = useRef<HTMLDivElement | null>(null);

    const isDesktop = screens.md !== false;
    const activeSlug = slug ?? 'setup';

    useEffect(() => {
        if (hash) {
            const targetId = safeDecodeHash(hash);
            const frame = window.requestAnimationFrame(() => {
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            return () => window.cancelAnimationFrame(frame);
        }

        scrollerRef.current?.scrollTo({ top: 0 });
        return undefined;
    }, [locationKey, pathname, hash]);

    const menuItems = useMemo<MenuProps['items']>(
        () =>
            CATALOG_GROUPS.flatMap((group) => {
                const groupPages = CATALOG_PAGES.filter((page) => page.group === group);
                if (groupPages.length === 0) {
                    return [];
                }

                return [
                    {
                        type: 'group' as const,
                        key: group,
                        label: group,
                        children: groupPages.map((page) => ({
                            key: page.slug,
                            icon: pageIcon(page.kind),
                            label:
                                page.kind === 'category' ? (
                                    <span className={styles.menuItemRow}>
                                        <span>{page.title}</span>
                                        <span className={styles.menuCount}>{page.stories.length}</span>
                                    </span>
                                ) : (
                                    page.title
                                ),
                        })),
                    },
                ];
            }),
        [styles.menuCount, styles.menuItemRow],
    );

    const normalizedQuery = query.trim().toLowerCase();

    const searchHits = useMemo<SearchHit[]>(() => {
        if (!normalizedQuery) {
            return [];
        }

        const hits: SearchHit[] = [];

        for (const page of CATALOG_PAGES) {
            if (
                page.title.toLowerCase().includes(normalizedQuery) ||
                page.summary.toLowerCase().includes(normalizedQuery)
            ) {
                hits.push({
                    key: `page-${page.slug}`,
                    to: `${Path.DesignSystem}/${page.slug}`,
                    title: page.title,
                    meta: page.group,
                });
            }

            if (page.kind === 'category') {
                for (const story of page.stories) {
                    const matchesStory =
                        story.title.toLowerCase().includes(normalizedQuery) ||
                        story.summary.toLowerCase().includes(normalizedQuery) ||
                        story.antdExports.some((exportName) => exportName.toLowerCase().includes(normalizedQuery));

                    if (matchesStory) {
                        hits.push({
                            key: `story-${page.slug}-${story.id}`,
                            to: `${Path.DesignSystem}/${page.slug}#story-${story.id}`,
                            title: story.title,
                            meta: `${page.title} · ${story.antdExports.join(', ')}`,
                        });
                    }
                }
            }
        }

        return hits;
    }, [normalizedQuery]);

    const sidebarBody = (
        <>
            <div className={styles.sidebarSearch}>
                <Input
                    allowClear
                    prefix={<SearchOutlined />}
                    placeholder="Search components..."
                    aria-label="Search components"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
            </div>

            <div className={styles.sidebarNav}>
                {normalizedQuery ? (
                    searchHits.length > 0 ? (
                        <div className={styles.searchResults}>
                            {searchHits.map((hit) => (
                                <button
                                    key={hit.key}
                                    type="button"
                                    className={styles.searchResultButton}
                                    onClick={() => {
                                        setDrawerOpen(false);
                                        navigate(hit.to);
                                    }}
                                >
                                    <span className={styles.searchResultTitle}>{hit.title}</span>
                                    <span className={styles.searchResultMeta}>{hit.meta}</span>
                                </button>
                            ))}
                        </div>
                    ) : (
                        <Empty
                            image={Empty.PRESENTED_IMAGE_SIMPLE}
                            description="No matching components"
                            style={{ marginBlock: 32 }}
                        />
                    )
                ) : (
                    <Menu
                        mode="inline"
                        selectedKeys={[activeSlug]}
                        items={menuItems}
                        onClick={({ key }) => {
                            navigate(`${Path.DesignSystem}/${key}`);
                            setDrawerOpen(false);
                        }}
                    />
                )}
            </div>
        </>
    );

    return (
        <div className={styles.shell}>
            <div className={styles.toolbar}>
                <Flex align="center" gap={12} wrap>
                    {!isDesktop ? (
                        <Button
                            size="small"
                            icon={<MenuOutlined />}
                            aria-label="Open catalog menu"
                            onClick={() => setDrawerOpen(true)}
                        >
                            Catalog
                        </Button>
                    ) : null}
                    <ThemeControls />
                </Flex>

                <CopyButton
                    size="small"
                    type="primary"
                    text={LOVABLE_SETUP_PROMPT}
                    feedback="Copied Lovable setup prompt"
                    label="Copy Lovable Setup Prompt"
                    copiedLabel="Copied Setup Prompt"
                />
            </div>

            <div className={styles.body}>
                {isDesktop ? <aside className={styles.sidebar}>{sidebarBody}</aside> : null}

                <Drawer
                    title="Design System"
                    placement="left"
                    size={288}
                    open={!isDesktop && drawerOpen}
                    destroyOnHidden
                    styles={{
                        body: {
                            padding: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            overflow: 'hidden',
                        },
                    }}
                    onClose={() => setDrawerOpen(false)}
                >
                    <div className={styles.drawerSidebar}>{sidebarBody}</div>
                </Drawer>

                <main ref={scrollerRef} className={styles.contentScroller}>
                    <div className={styles.stage}>
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};
