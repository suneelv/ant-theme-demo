import { useMemo, useState } from 'react';
import type { Key, ReactNode } from 'react';
import { Button, Checkbox, ConfigProvider, Divider, Empty, Flex, Input, Spin, Tree, Typography, theme } from 'antd';
import type { TreeDataNode } from 'antd';
import { createStyles } from 'antd-style';
import {
    AppstoreOutlined,
    BankOutlined,
    BuildOutlined,
    CompassOutlined,
    GatewayOutlined,
    GlobalOutlined,
    MinusSquareOutlined,
    PlusSquareOutlined,
    SearchOutlined,
} from '@ant-design/icons';

export type LocationLevel = 'region' | 'campus' | 'building' | 'floor' | 'zone' | 'room';

export interface LocationTreeNode {
    id: string;
    title: string;
    type: LocationLevel;
    code?: string;
    disabled?: boolean;
    meta?: string;
    children?: LocationTreeNode[];
}

export interface LocationTreePickerProps {
    nodes: LocationTreeNode[];
    value: string[];
    onChange: (ids: string[]) => void;
    mode?: 'single' | 'multiple';
    pickableTypes?: readonly LocationLevel[];
    cascadeSelection?: boolean;
    showSearch?: boolean;
    showCollapseAll?: boolean;
    showSelectAll?: boolean;
    hideDisabled?: boolean;
    loading?: boolean;
    emptyText?: string;
    searchPlaceholder?: string;
    toolbarExtra?: ReactNode;
    height?: number;
}

const LEVEL_ICONS = {
    region: <GlobalOutlined />,
    campus: <CompassOutlined />,
    building: <BankOutlined />,
    floor: <BuildOutlined />,
    zone: <GatewayOutlined />,
    room: <AppstoreOutlined />,
} satisfies Record<LocationLevel, ReactNode>;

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

const pruneDisabledNodes = (nodes: readonly LocationTreeNode[]): LocationTreeNode[] =>
    nodes
        .filter((node) => !node.disabled)
        .map((node) => ({
            ...node,
            children: node.children ? pruneDisabledNodes(node.children) : undefined,
        }));

const filterLocationNodes = (nodes: readonly LocationTreeNode[], lowerQuery: string): LocationTreeNode[] =>
    nodes.flatMap((node) => {
        const directMatch =
            node.title.toLowerCase().includes(lowerQuery) ||
            (node.code !== undefined && node.code.toLowerCase().includes(lowerQuery));
        const filteredChildren = node.children ? filterLocationNodes(node.children, lowerQuery) : [];

        if (!directMatch && filteredChildren.length === 0) {
            return [];
        }
        return [
            {
                ...node,
                children: filteredChildren.length > 0 ? filteredChildren : undefined,
            },
        ];
    });

const collectBranchIds = (nodes: readonly LocationTreeNode[], maxDepth?: number, depth = 0): string[] => {
    const ids: string[] = [];
    for (const node of nodes) {
        if (node.children && node.children.length > 0) {
            if (maxDepth === undefined || depth < maxDepth) {
                ids.push(node.id);
            }
            ids.push(...collectBranchIds(node.children, maxDepth, depth + 1));
        }
    }
    return ids;
};

const findNodeById = (nodes: readonly LocationTreeNode[], targetId: string): LocationTreeNode | undefined => {
    for (const node of nodes) {
        if (node.id === targetId) {
            return node;
        }
        if (node.children) {
            const match = findNodeById(node.children, targetId);
            if (match) {
                return match;
            }
        }
    }
    return undefined;
};

const isTypeAllowed = (node: LocationTreeNode, pickableSet: ReadonlySet<LocationLevel> | null): boolean =>
    pickableSet === null || pickableSet.has(node.type);

const isNodePickable = (node: LocationTreeNode, pickableSet: ReadonlySet<LocationLevel> | null): boolean =>
    !node.disabled && isTypeAllowed(node, pickableSet);

const collectPickableIds = (
    nodes: readonly LocationTreeNode[],
    pickableSet: ReadonlySet<LocationLevel> | null,
): string[] => {
    const ids: string[] = [];
    for (const node of nodes) {
        if (isNodePickable(node, pickableSet)) {
            ids.push(node.id);
        }
        if (node.children) {
            ids.push(...collectPickableIds(node.children, pickableSet));
        }
    }
    return ids;
};

const reconcileCascadeAncestors = (
    nodes: readonly LocationTreeNode[],
    selected: Set<string>,
    pickableSet: ReadonlySet<LocationLevel> | null,
): void => {
    const visit = (node: LocationTreeNode): { total: number; checked: number } => {
        let childTotal = 0;
        let childChecked = 0;

        if (node.children) {
            for (const child of node.children) {
                const sub = visit(child);
                childTotal += sub.total;
                childChecked += sub.checked;
            }
        }

        const selfPickable = isNodePickable(node, pickableSet);
        if (selfPickable && childTotal > 0) {
            if (childChecked === childTotal) {
                selected.add(node.id);
            } else {
                selected.delete(node.id);
            }
        }

        const selfChecked = selfPickable && selected.has(node.id) ? 1 : 0;
        return {
            total: childTotal + (selfPickable ? 1 : 0),
            checked: childChecked + selfChecked,
        };
    };

    for (const root of nodes) {
        visit(root);
    }
};

const collectHalfCheckedIds = (
    nodes: readonly LocationTreeNode[],
    selectedSet: ReadonlySet<string>,
    pickableSet: ReadonlySet<LocationLevel> | null,
): string[] => {
    const halfIds: string[] = [];

    const visit = (node: LocationTreeNode): number => {
        let checkedInSubtree = isNodePickable(node, pickableSet) && selectedSet.has(node.id) ? 1 : 0;
        let childChecked = 0;

        if (node.children) {
            for (const child of node.children) {
                childChecked += visit(child);
            }
        }

        if (isNodePickable(node, pickableSet) && !selectedSet.has(node.id) && childChecked > 0) {
            halfIds.push(node.id);
        }

        checkedInSubtree += childChecked;
        return checkedInSubtree;
    };

    for (const root of nodes) {
        visit(root);
    }

    return halfIds;
};

const useStyles = createStyles(({ token, css }) => {
    const firstLineTextHeight = Math.round(token.fontSize * token.lineHeight);
    const verticalPad = Math.max(0, (token.controlHeightSM - firstLineTextHeight) / 2);

    return {
        root: css`
            display: flex;
            flex-direction: column;
            border: 1px solid ${token.colorBorderSecondary};
            border-radius: ${token.borderRadiusLG}px;
            background: ${token.colorBgContainer};
            overflow: hidden;
        `,
        toolbar: css`
            padding: ${token.padding}px;
        `,
        selectAllBar: css`
            padding: ${token.paddingXS}px ${token.padding}px;
            border-bottom: 1px solid ${token.colorSplit};
            background: ${token.colorFillQuaternary};
        `,
        treeViewport: css`
            overflow-y: auto;
            padding: ${token.paddingSM}px ${token.padding}px;
        `,
        stateBox: css`
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 220px;
            padding: ${token.paddingLG}px;
        `,
        tree: css`
            && {
                background: transparent;

                .ant-tree-switcher-leaf-line::after {
                    display: none;
                }

                .ant-tree-treenode-leaf-last .ant-tree-switcher-leaf-line::before {
                    top: 0 !important;
                }

                .ant-tree-treenode:not(.ant-tree-treenode-disabled) .ant-tree-node-content-wrapper:hover {
                    background-color: ${token.controlItemBgHover};
                }
            }
        `,
        rowTitle: css`
            display: flex;
            align-items: flex-start;
            gap: ${token.marginXS}px;
            min-height: ${token.controlHeightSM}px;
            width: 100%;
        `,
        firstLineSlot: css`
            height: ${token.controlHeightSM}px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex: none;
        `,
        radioOuter: css`
            width: 16px;
            height: 16px;
            border-radius: 50%;
            border: 1px solid ${token.colorBorder};
            background: ${token.colorBgContainer};
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: border-color ${token.motionDurationFast};
        `,
        radioOuterChecked: css`
            border-color: ${token.colorPrimary};
        `,
        radioOuterDisabled: css`
            border-color: ${token.colorBorder};
            background: ${token.colorBgContainerDisabled};
        `,
        radioDot: css`
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: ${token.colorPrimary};
        `,
        labelBody: css`
            flex: 1;
            min-width: 0;
            min-height: ${token.controlHeightSM}px;
            padding-block: ${verticalPad}px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: ${token.marginXS}px;
        `,
        clampedText: css`
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
            overflow: hidden;
            word-break: break-word;
            line-height: ${token.lineHeight};
        `,
        codeBadge: css`
            margin-inline-start: ${token.marginXS}px;
            font-family: ${token.fontFamilyCode};
            font-size: ${token.fontSizeSM}px;
            color: ${token.colorTextTertiary};
        `,
        metaBadge: css`
            flex: none;
            font-size: ${token.fontSizeSM}px;
            color: ${token.colorTextTertiary};
            line-height: ${token.lineHeight};
            align-self: flex-start;
        `,
        mark: css`
            background: ${token.colorPrimaryBg};
            color: ${token.colorText};
            padding: 0 2px;
            border-radius: 2px;
        `,
    };
});

export const LocationTreePicker = ({
    nodes,
    value,
    onChange,
    mode = 'multiple',
    pickableTypes,
    cascadeSelection = false,
    showSearch = true,
    showCollapseAll = true,
    showSelectAll = false,
    hideDisabled = false,
    loading = false,
    emptyText = 'No matching locations',
    searchPlaceholder = 'Search locations or codes...',
    toolbarExtra,
    height = 400,
}: LocationTreePickerProps) => {
    const { token } = theme.useToken();
    const { styles, cx } = useStyles();

    const [query, setQuery] = useState('');
    const trimmedQuery = query.trim();

    const baseNodes = useMemo(() => (hideDisabled ? pruneDisabledNodes(nodes) : nodes), [nodes, hideDisabled]);
    const defaultExpandedKeys = useMemo(() => collectBranchIds(baseNodes, 2), [baseNodes]);

    const [userExpandedKeys, setUserExpandedKeys] = useState<string[] | null>(null);
    const [searchExpandedKeys, setSearchExpandedKeys] = useState<string[] | null>(null);

    const visibleNodes = useMemo(
        () => (trimmedQuery ? filterLocationNodes(baseNodes, trimmedQuery.toLowerCase()) : baseNodes),
        [baseNodes, trimmedQuery],
    );

    const autoSearchExpandedKeys = useMemo(
        () => (trimmedQuery ? collectBranchIds(visibleNodes) : []),
        [trimmedQuery, visibleNodes],
    );

    const expandedKeys = trimmedQuery
        ? (searchExpandedKeys ?? autoSearchExpandedKeys)
        : (userExpandedKeys ?? defaultExpandedKeys);

    const updateExpandedKeys = (nextKeys: string[]) => {
        if (trimmedQuery) {
            setSearchExpandedKeys(nextKeys);
        } else {
            setUserExpandedKeys(nextKeys);
        }
    };

    const pickableSet = useMemo(
        () => (pickableTypes && pickableTypes.length > 0 ? new Set<LocationLevel>(pickableTypes) : null),
        [pickableTypes],
    );

    const selectedSet = useMemo(() => new Set(value), [value]);

    const visiblePickableIds = useMemo(
        () => collectPickableIds(visibleNodes, pickableSet),
        [visibleNodes, pickableSet],
    );

    const checkedVisibleCount = useMemo(
        () => visiblePickableIds.filter((id) => selectedSet.has(id)).length,
        [visiblePickableIds, selectedSet],
    );

    const allVisibleSelected = visiblePickableIds.length > 0 && checkedVisibleCount === visiblePickableIds.length;
    const selectAllIndeterminate = checkedVisibleCount > 0 && checkedVisibleCount < visiblePickableIds.length;

    const handleToggleSelectAll = (checked: boolean) => {
        const next = new Set(value);
        for (const id of visiblePickableIds) {
            if (checked) {
                next.add(id);
            } else {
                next.delete(id);
            }
        }
        if (cascadeSelection) {
            reconcileCascadeAncestors(baseNodes, next, pickableSet);
        }
        onChange(Array.from(next));
    };

    const toggleBranchExpansion = (nodeId: string) => {
        const currentSet = new Set(expandedKeys);
        if (currentSet.has(nodeId)) {
            currentSet.delete(nodeId);
        } else {
            currentSet.add(nodeId);
        }
        updateExpandedKeys(Array.from(currentSet));
    };

    const applyCheckToggle = (nodeId: string, nextChecked: boolean) => {
        const activeSource = trimmedQuery ? visibleNodes : baseNodes;
        const targetNode = findNodeById(activeSource, nodeId);
        if (!targetNode || targetNode.disabled) {
            return;
        }

        const idsToToggle = cascadeSelection
            ? collectPickableIds([targetNode], pickableSet)
            : isNodePickable(targetNode, pickableSet)
              ? [targetNode.id]
              : [];

        if (idsToToggle.length === 0) {
            return;
        }

        const next = new Set(value);
        for (const id of idsToToggle) {
            if (nextChecked) {
                next.add(id);
            } else {
                next.delete(id);
            }
        }
        if (cascadeSelection) {
            reconcileCascadeAncestors(baseNodes, next, pickableSet);
        }
        onChange(Array.from(next));
    };

    const halfCheckedIds = useMemo(
        () =>
            mode === 'multiple' && cascadeSelection
                ? collectHalfCheckedIds(baseNodes, selectedSet, pickableSet)
                : [],
        [mode, cascadeSelection, baseNodes, selectedSet, pickableSet],
    );

    const treeData = useMemo(() => {
        const build = (items: readonly LocationTreeNode[]): TreeDataNode[] =>
            items.map((node) => {
                const typeAllowed = isTypeAllowed(node, pickableSet);
                const pickable = !node.disabled && typeAllowed;
                const isSelected = selectedSet.has(node.id);
                const children = node.children && node.children.length > 0 ? build(node.children) : undefined;

                return {
                    key: node.id,
                    disabled: Boolean(node.disabled),
                    checkable: mode === 'multiple' && typeAllowed,
                    disableCheckbox: Boolean(node.disabled),
                    selectable: mode === 'single' && pickable,
                    children,
                    title: (
                        <div className={styles.rowTitle}>
                            {mode === 'single' && typeAllowed ? (
                                <span className={styles.firstLineSlot} aria-hidden="true">
                                    <span
                                        className={cx(
                                            styles.radioOuter,
                                            isSelected && styles.radioOuterChecked,
                                            node.disabled && styles.radioOuterDisabled,
                                        )}
                                    >
                                        {isSelected ? <span className={styles.radioDot} /> : null}
                                    </span>
                                </span>
                            ) : null}

                            <span
                                className={styles.firstLineSlot}
                                style={{
                                    color: node.disabled ? token.colorTextDisabled : token.colorTextSecondary,
                                }}
                            >
                                {LEVEL_ICONS[node.type]}
                            </span>

                            <div className={styles.labelBody}>
                                <div className={styles.clampedText}>
                                    <span>{renderHighlighted(node.title, trimmedQuery, styles.mark)}</span>
                                    {node.code ? (
                                        <span className={styles.codeBadge}>
                                            {renderHighlighted(node.code, trimmedQuery, styles.mark)}
                                        </span>
                                    ) : null}
                                </div>
                                {node.meta ? <span className={styles.metaBadge}>{node.meta}</span> : null}
                            </div>
                        </div>
                    ),
                };
            });

        return build(visibleNodes);
    }, [
        visibleNodes,
        pickableSet,
        selectedSet,
        mode,
        styles,
        cx,
        token.colorTextDisabled,
        token.colorTextSecondary,
        trimmedQuery,
    ]);

    const handleExpand = (keys: Key[]) => {
        updateExpandedKeys(keys.map(String));
    };

    const showToolbar = showSearch || showCollapseAll || Boolean(toolbarExtra);

    return (
        <div className={styles.root}>
            {showToolbar ? (
                <>
                    <Flex align="center" gap="small" wrap className={styles.toolbar}>
                        {showSearch ? (
                            <Input
                                prefix={<SearchOutlined />}
                                allowClear
                                value={query}
                                placeholder={searchPlaceholder}
                                onChange={(event) => {
                                    setQuery(event.target.value);
                                    setSearchExpandedKeys(null);
                                }}
                                style={{ flex: 1, minWidth: 180 }}
                            />
                        ) : null}
                        {showCollapseAll ? (
                            <Button
                                size="small"
                                disabled={expandedKeys.length === 0}
                                onClick={() => updateExpandedKeys([])}
                            >
                                Collapse all
                            </Button>
                        ) : null}
                        {toolbarExtra}
                    </Flex>
                    <Divider style={{ margin: 0 }} />
                </>
            ) : null}

            {mode === 'multiple' && showSelectAll && !loading && visiblePickableIds.length > 0 ? (
                <Flex align="center" justify="space-between" className={styles.selectAllBar}>
                    <Checkbox
                        checked={allVisibleSelected}
                        indeterminate={selectAllIndeterminate}
                        onChange={(event) => handleToggleSelectAll(event.target.checked)}
                    >
                        Select all visible
                    </Checkbox>
                    <Typography.Text type="secondary" style={{ fontSize: token.fontSizeSM }}>
                        {checkedVisibleCount} / {visiblePickableIds.length}
                    </Typography.Text>
                </Flex>
            ) : null}

            <div className={styles.treeViewport} style={{ height }}>
                {loading ? (
                    <div className={styles.stateBox}>
                        <Spin />
                    </div>
                ) : treeData.length === 0 ? (
                    <div className={styles.stateBox}>
                        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyText} />
                    </div>
                ) : (
                    <ConfigProvider
                        theme={{
                            components: {
                                Tree: {
                                    indentSize: 24,
                                    switcherSize: 24,
                                },
                            },
                        }}
                    >
                        <Tree
                            blockNode
                            className={styles.tree}
                            showLine={{ showLeafIcon: false }}
                            switcherIcon={({ expanded }) =>
                                expanded ? <MinusSquareOutlined /> : <PlusSquareOutlined />
                            }
                            treeData={treeData}
                            expandedKeys={expandedKeys}
                            onExpand={handleExpand}
                            checkable={mode === 'multiple'}
                            checkStrictly
                            checkedKeys={
                                mode === 'multiple'
                                    ? {
                                          checked: value,
                                          halfChecked: halfCheckedIds,
                                      }
                                    : undefined
                            }
                            selectedKeys={mode === 'single' ? value.slice(0, 1) : []}
                            onCheck={(_checked, info) => {
                                applyCheckToggle(String(info.node.key), info.checked);
                            }}
                            onSelect={(_keys, info) => {
                                if (mode === 'single' && !info.node.disabled) {
                                    onChange([String(info.node.key)]);
                                }
                            }}
                            onClick={(_event, treeNode) => {
                                if (!treeNode.disabled && !treeNode.selectable && !treeNode.checkable && treeNode.children?.length) {
                                    toggleBranchExpansion(String(treeNode.key));
                                }
                            }}
                        />
                    </ConfigProvider>
                )}
            </div>
        </div>
    );
};
