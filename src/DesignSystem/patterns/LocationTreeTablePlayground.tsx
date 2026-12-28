import { useState } from 'react';
import { Card, Flex, Switch, Typography } from 'antd';
import { LocationTreeTable } from './LocationTreeTable';
import type { LocationTableRow } from './LocationTreeTable';

const SAMPLE_LOCATION_ROWS: LocationTableRow[] = [
    {
        id: 'reg-north-europe',
        name: 'North Europe',
        code: 'NE-REG',
        type: 'region',
        areaSqm: 26800,
        capacity: 1940,
        workstations: 1460,
        occupancyPct: 74,
        status: 'active',
        description: 'Regional workplace portfolio covering Central Campus and Harbor Campus facilities.',
        children: [
            {
                id: 'cmp-central',
                name: 'Central Campus',
                code: 'NE-CC',
                type: 'campus',
                areaSqm: 18400,
                capacity: 1320,
                workstations: 980,
                occupancyPct: 77,
                status: 'active',
                description: 'Primary urban campus connected to central transit with shared dining and auditorium.',
                children: [
                    {
                        id: 'bld-a',
                        name: 'Building A',
                        code: 'CC-BLDA',
                        type: 'building',
                        areaSqm: 11200,
                        capacity: 820,
                        workstations: 620,
                        occupancyPct: 79,
                        status: 'active',
                        description: 'Six-story timber and glass workspace housing product, design, and client briefing.',
                        children: [
                            {
                                id: 'fl-a1',
                                name: 'Floor 1',
                                code: 'BLDA-F1',
                                type: 'floor',
                                areaSqm: 2800,
                                capacity: 210,
                                workstations: 120,
                                occupancyPct: 71,
                                status: 'active',
                                description: 'Ground-level reception, townhall commons, and modular project rooms.',
                                children: [
                                    {
                                        id: 'zn-a1-commons',
                                        name: 'Atrium Collaboration Zone',
                                        code: 'BLDA-F1-Z1',
                                        type: 'zone',
                                        areaSqm: 940,
                                        capacity: 88,
                                        workstations: 48,
                                        occupancyPct: 68,
                                        status: 'active',
                                        description: 'Open collaboration tables, banquette seating, and mobile whiteboards.',
                                        children: [
                                            {
                                                id: 'rm-a101',
                                                name: 'Conference Room 1.01 · Solstice',
                                                code: 'BLDA-101',
                                                type: 'room',
                                                areaSqm: 54,
                                                capacity: 16,
                                                occupancyPct: 88,
                                                status: 'active',
                                                description: 'Dual 85-inch displays, ceiling microphone array, and whiteboard wall.',
                                            },
                                            {
                                                id: 'rm-a104',
                                                name: 'Focus Pod 1.04',
                                                code: 'BLDA-104',
                                                type: 'room',
                                                areaSqm: 9,
                                                capacity: 2,
                                                workstations: 2,
                                                occupancyPct: 50,
                                                status: 'active',
                                                description: 'Acoustic two-person booth equipped with USB-C dock and task lighting.',
                                            },
                                        ],
                                    },
                                ],
                            },
                            {
                                id: 'fl-a2',
                                name: 'Floor 2',
                                code: 'BLDA-F2',
                                type: 'floor',
                                areaSqm: 2950,
                                capacity: 240,
                                workstations: 196,
                                occupancyPct: 84,
                                status: 'active',
                                description: 'Neighborhood desk clusters for product engineering and research teams.',
                                children: [
                                    {
                                        id: 'zn-a2-north',
                                        name: 'North Wing Neighborhood',
                                        code: 'BLDA-F2-NW',
                                        type: 'zone',
                                        areaSqm: 1420,
                                        capacity: 118,
                                        workstations: 96,
                                        occupancyPct: 86,
                                        status: 'active',
                                        description: 'Sit-stand desk banks paired with three sprint rooms and quiet alcoves.',
                                        children: [
                                            {
                                                id: 'rm-a201',
                                                name: 'Boardroom 2.01 · Meridian',
                                                code: 'BLDA-201',
                                                type: 'room',
                                                areaSqm: 68,
                                                capacity: 20,
                                                occupancyPct: 90,
                                                status: 'active',
                                                description: 'Executive briefing room with integrated camera tracking and catering credenza.',
                                            },
                                            {
                                                id: 'rm-a206',
                                                name: 'Focus Pod 2.06',
                                                code: 'BLDA-206',
                                                type: 'room',
                                                areaSqm: 8,
                                                capacity: 1,
                                                workstations: 1,
                                                occupancyPct: 100,
                                                status: 'active',
                                                description: 'Single-occupancy call booth with occupancy sensor and acoustic panels.',
                                            },
                                        ],
                                    },
                                    {
                                        id: 'zn-a2-south',
                                        name: 'South Wing Studio',
                                        code: 'BLDA-F2-SW',
                                        type: 'zone',
                                        areaSqm: 1530,
                                        capacity: 122,
                                        workstations: 100,
                                        occupancyPct: 0,
                                        status: 'maintenance',
                                        description: 'Temporarily offline for lighting retrofit and desk sensor recalibration.',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                id: 'cmp-harbor',
                name: 'Harbor Campus',
                code: 'NE-HC',
                type: 'campus',
                areaSqm: 8400,
                capacity: 620,
                workstations: 480,
                occupancyPct: 68,
                status: 'active',
                description: 'Waterfront engineering and hardware reliability campus with prototype workshops.',
                children: [
                    {
                        id: 'bld-harbor-east',
                        name: 'Waterfront Pavilion',
                        code: 'HC-PAV',
                        type: 'building',
                        areaSqm: 8400,
                        capacity: 620,
                        workstations: 480,
                        occupancyPct: 68,
                        status: 'active',
                        description: 'Three-level pavilion featuring flexible team benches and waterfront terrace.',
                        children: [
                            {
                                id: 'fl-pav-1',
                                name: 'Floor 1 · Reliability Lab',
                                code: 'PAV-F1',
                                type: 'floor',
                                areaSqm: 2800,
                                capacity: 180,
                                workstations: 140,
                                occupancyPct: 64,
                                status: 'active',
                                description: 'Hardware test benches, acoustic chamber, and team review rooms.',
                                children: [
                                    {
                                        id: 'rm-pav-102',
                                        name: 'Conference Room 1.02 · Archipelago',
                                        code: 'PAV-102',
                                        type: 'room',
                                        areaSqm: 42,
                                        capacity: 12,
                                        occupancyPct: 75,
                                        status: 'active',
                                        description: 'Twelve-seat project review room adjacent to the hardware lab.',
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

export const LocationTreeTablePlayground = () => {
    const [loading, setLoading] = useState(false);

    return (
        <Flex vertical gap="middle">
            <Card size="small" variant="outlined">
                <Flex align="center" justify="space-between" gap="middle" wrap>
                    <Typography.Text type="secondary">
                        Click any row to inspect location details in the resizable side panel, toggle density and
                        columns under View, or use ArrowRight and ArrowLeft on a focused row.
                    </Typography.Text>

                    <Flex align="center" gap={8}>
                        <Switch size="small" checked={loading} onChange={setLoading} />
                        <Typography.Text>Loading</Typography.Text>
                    </Flex>
                </Flex>
            </Card>

            <LocationTreeTable data={SAMPLE_LOCATION_ROWS} loading={loading} title="Workplace Locations" />
        </Flex>
    );
};
