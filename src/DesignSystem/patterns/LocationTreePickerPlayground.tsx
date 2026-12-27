import { useMemo, useState } from 'react';
import { Button, Card, Col, Empty, Flex, Row, Segmented, Switch, Tag, Typography, theme } from 'antd';
import { LocationTreePicker } from './LocationTreePicker';
import type { LocationLevel, LocationTreeNode } from './LocationTreePicker';

type SelectionModeOption = 'multiple' | 'single';
type PickableScopeOption = 'all' | 'floors-rooms';

const ROOMS_AND_FLOORS: readonly LocationLevel[] = ['floor', 'room'];

const SAMPLE_LOCATION_TREE: LocationTreeNode[] = [
    {
        id: 'reg-ne',
        title: 'North Europe',
        type: 'region',
        code: 'NE',
        meta: '2 campuses',
        children: [
            {
                id: 'cmp-central',
                title: 'Central Campus',
                type: 'campus',
                code: 'CC',
                meta: '1,420 seats',
                children: [
                    {
                        id: 'bld-a',
                        title: 'Building A · Innovation Hub',
                        type: 'building',
                        code: 'BLD-A',
                        meta: '3 floors',
                        children: [
                            {
                                id: 'fl-a1',
                                title: 'Floor 1 · Commons & Briefing',
                                type: 'floor',
                                code: 'A-F1',
                                meta: '180 seats',
                                children: [
                                    {
                                        id: 'zn-a1-east',
                                        title: 'East Briefing Wing',
                                        type: 'zone',
                                        code: 'A-F1-E',
                                        children: [
                                            {
                                                id: 'rm-a101',
                                                title: 'Auditorium 1.01 · All-Hands Townhall & Hybrid Broadcast Studio With Dual Projection Walls',
                                                type: 'room',
                                                code: 'A-101',
                                                meta: '120 cap',
                                            },
                                            {
                                                id: 'rm-a102',
                                                title: 'Workshop Room 1.02 · Modular Design Sprint Space',
                                                type: 'room',
                                                code: 'A-102',
                                                meta: '24 cap',
                                            },
                                        ],
                                    },
                                    {
                                        id: 'zn-a1-mech',
                                        title: 'West Mechanical & AV Rack Zone (Closed for HVAC Upgrade)',
                                        type: 'zone',
                                        code: 'A-F1-M',
                                        disabled: true,
                                        meta: 'Offline',
                                    },
                                ],
                            },
                            {
                                id: 'fl-a2',
                                title: 'Floor 2 · Product & Design',
                                type: 'floor',
                                code: 'A-F2',
                                meta: '240 seats',
                                children: [
                                    {
                                        id: 'zn-a2-north',
                                        title: 'North Studio Neighborhood',
                                        type: 'zone',
                                        code: 'A-F2-N',
                                        children: [
                                            {
                                                id: 'rm-a201',
                                                title: 'Boardroom 2.01 · Executive Strategy & Multi-Display Video Conferencing Suite With Acoustic Privacy Glazing',
                                                type: 'room',
                                                code: 'A-201',
                                                meta: '18 cap',
                                            },
                                            {
                                                id: 'rm-a204',
                                                title: 'Focus Room 2.04 · Quiet Pairing Pod',
                                                type: 'room',
                                                code: 'A-204',
                                                meta: '4 cap',
                                            },
                                            {
                                                id: 'rm-a208',
                                                title: 'Project Room 2.08 · Research Synthesis Lab',
                                                type: 'room',
                                                code: 'A-208',
                                                meta: '10 cap',
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                    {
                        id: 'bld-b',
                        title: 'Building B · Engineering Annex',
                        type: 'building',
                        code: 'BLD-B',
                        meta: '2 floors',
                        children: [
                            {
                                id: 'fl-b1',
                                title: 'Floor 1 · Systems & Hardware',
                                type: 'floor',
                                code: 'B-F1',
                                meta: '160 seats',
                                children: [
                                    {
                                        id: 'rm-b105',
                                        title: 'Briefing Room 1.05 · Incident Review',
                                        type: 'room',
                                        code: 'B-105',
                                        meta: '12 cap',
                                    },
                                    {
                                        id: 'rm-b109',
                                        title: 'Prototype Lab 1.09 (Calibration Lockout)',
                                        type: 'room',
                                        code: 'B-109',
                                        disabled: true,
                                        meta: 'Maintenance',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                id: 'cmp-harbor',
                title: 'Harbor Campus',
                type: 'campus',
                code: 'HC',
                meta: '640 seats',
                children: [
                    {
                        id: 'bld-harbor-1',
                        title: 'Harbor House',
                        type: 'building',
                        code: 'HH-1',
                        children: [
                            {
                                id: 'fl-hh-3',
                                title: 'Floor 3 · Waterfront Terrace',
                                type: 'floor',
                                code: 'HH-F3',
                                children: [
                                    {
                                        id: 'rm-hh-301',
                                        title: 'Conference 3.01 · Baltic View',
                                        type: 'room',
                                        code: 'HH-301',
                                        meta: '14 cap',
                                    },
                                    {
                                        id: 'rm-hh-302',
                                        title: 'Focus Booth 3.02',
                                        type: 'room',
                                        code: 'HH-302',
                                        meta: '2 cap',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
        ],
    },
];

interface FlatNodeSummary {
    node: LocationTreeNode;
    pathLabel: string;
}

const flattenLocationNodes = (
    nodes: readonly LocationTreeNode[],
    ancestors: readonly string[] = [],
    map = new Map<string, FlatNodeSummary>(),
): Map<string, FlatNodeSummary> => {
    for (const node of nodes) {
        const nextTrail = [...ancestors, node.title];
        map.set(node.id, {
            node,
            pathLabel: nextTrail.join(' / '),
        });
        if (node.children) {
            flattenLocationNodes(node.children, nextTrail, map);
        }
    }
    return map;
};

export const LocationTreePickerPlayground = () => {
    const { token } = theme.useToken();

    const [mode, setMode] = useState<SelectionModeOption>('multiple');
    const [pickableScope, setPickableScope] = useState<PickableScopeOption>('all');
    const [cascadeSelection, setCascadeSelection] = useState(true);
    const [showSelectAll, setShowSelectAll] = useState(true);
    const [showCollapseAll, setShowCollapseAll] = useState(true);
    const [loading, setLoading] = useState(false);

    const [selectedIds, setSelectedIds] = useState<string[]>(['rm-a201', 'rm-a204']);

    const nodeLookup = useMemo(() => flattenLocationNodes(SAMPLE_LOCATION_TREE), []);

    const pickableTypes = pickableScope === 'floors-rooms' ? ROOMS_AND_FLOORS : undefined;

    const sanitizeSelection = (ids: string[], nextMode: SelectionModeOption, nextScope: PickableScopeOption) => {
        const allowed = nextScope === 'floors-rooms' ? new Set<LocationLevel>(ROOMS_AND_FLOORS) : null;
        const filtered = ids.filter((id) => {
            const entry = nodeLookup.get(id);
            return entry !== undefined && !entry.node.disabled && (allowed === null || allowed.has(entry.node.type));
        });
        return nextMode === 'single' ? filtered.slice(0, 1) : filtered;
    };

    const handleModeChange = (nextMode: SelectionModeOption) => {
        setMode(nextMode);
        setSelectedIds((prev) => sanitizeSelection(prev, nextMode, pickableScope));
    };

    const handleScopeChange = (nextScope: PickableScopeOption) => {
        setPickableScope(nextScope);
        setSelectedIds((prev) => sanitizeSelection(prev, mode, nextScope));
    };

    const selectedEntries = useMemo(
        () =>
            selectedIds
                .map((id) => nodeLookup.get(id))
                .filter((entry): entry is FlatNodeSummary => entry !== undefined),
        [selectedIds, nodeLookup],
    );

    return (
        <Flex vertical gap="middle">
            <Card size="small" variant="outlined">
                <Flex align="center" justify="space-between" gap="middle" wrap>
                    <Flex align="center" gap="small" wrap>
                        <Segmented<SelectionModeOption>
                            value={mode}
                            onChange={handleModeChange}
                            options={[
                                { label: 'Multiple select', value: 'multiple' },
                                { label: 'Single select', value: 'single' },
                            ]}
                        />
                        <Segmented<PickableScopeOption>
                            value={pickableScope}
                            onChange={handleScopeChange}
                            options={[
                                { label: 'All levels pickable', value: 'all' },
                                { label: 'Rooms & floors only', value: 'floors-rooms' },
                            ]}
                        />
                    </Flex>

                    <Flex align="center" gap="middle" wrap>
                        <Flex align="center" gap={token.marginXS}>
                            <Switch
                                size="small"
                                checked={cascadeSelection}
                                disabled={mode === 'single'}
                                onChange={setCascadeSelection}
                            />
                            <Typography.Text type={mode === 'single' ? 'secondary' : undefined}>
                                Cascade selection
                            </Typography.Text>
                        </Flex>
                        <Flex align="center" gap={token.marginXS}>
                            <Switch
                                size="small"
                                checked={showSelectAll}
                                disabled={mode === 'single'}
                                onChange={setShowSelectAll}
                            />
                            <Typography.Text type={mode === 'single' ? 'secondary' : undefined}>
                                Select all
                            </Typography.Text>
                        </Flex>
                        <Flex align="center" gap={token.marginXS}>
                            <Switch size="small" checked={showCollapseAll} onChange={setShowCollapseAll} />
                            <Typography.Text>Collapse all</Typography.Text>
                        </Flex>
                        <Flex align="center" gap={token.marginXS}>
                            <Switch size="small" checked={loading} onChange={setLoading} />
                            <Typography.Text>Loading</Typography.Text>
                        </Flex>
                    </Flex>
                </Flex>
            </Card>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={15}>
                    <LocationTreePicker
                        nodes={SAMPLE_LOCATION_TREE}
                        value={selectedIds}
                        onChange={setSelectedIds}
                        mode={mode}
                        pickableTypes={pickableTypes}
                        cascadeSelection={cascadeSelection}
                        showSelectAll={showSelectAll}
                        showCollapseAll={showCollapseAll}
                        loading={loading}
                        height={420}
                    />
                </Col>

                <Col xs={24} lg={9}>
                    <Card
                        size="small"
                        variant="outlined"
                        title={`Selected Locations (${selectedEntries.length})`}
                        extra={
                            selectedEntries.length > 0 ? (
                                <Button type="link" size="small" onClick={() => setSelectedIds([])}>
                                    Clear
                                </Button>
                            ) : null
                        }
                        style={{ height: '100%' }}
                    >
                        {selectedEntries.length === 0 ? (
                            <Empty
                                image={Empty.PRESENTED_IMAGE_SIMPLE}
                                description="Select a location from the hierarchy"
                            />
                        ) : (
                            <Flex vertical gap={token.marginXS}>
                                {selectedEntries.map(({ node, pathLabel }) => (
                                    <Card key={node.id} size="small" variant="outlined">
                                        <Flex align="flex-start" justify="space-between" gap={token.marginXS}>
                                            <div style={{ minWidth: 0 }}>
                                                <Flex align="center" gap={token.marginXS} wrap>
                                                    <Typography.Text strong>{node.title}</Typography.Text>
                                                    {node.code ? (
                                                        <Tag variant="filled">{node.code}</Tag>
                                                    ) : null}
                                                </Flex>
                                                <Typography.Text
                                                    type="secondary"
                                                    style={{
                                                        display: 'block',
                                                        fontSize: token.fontSizeSM,
                                                    }}
                                                >
                                                    {pathLabel}
                                                </Typography.Text>
                                            </div>
                                            <Button
                                                type="text"
                                                size="small"
                                                onClick={() =>
                                                    setSelectedIds((prev) =>
                                                        prev.filter((item) => item !== node.id),
                                                    )
                                                }
                                            >
                                                Remove
                                            </Button>
                                        </Flex>
                                    </Card>
                                ))}
                            </Flex>
                        )}
                    </Card>
                </Col>
            </Row>
        </Flex>
    );
};
