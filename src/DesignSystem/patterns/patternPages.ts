import type { PatternPage } from '../catalog.types';
import { AppShellPlayground } from './AppShellPlayground';
import { LocationTreePickerPlayground } from './LocationTreePickerPlayground';
import { LocationTreeTablePlayground } from './LocationTreeTablePlayground';
import workplaceNavigationShellCode from './WorkplaceNavigationShell.tsx?raw';
import locationTreePickerCode from './LocationTreePicker.tsx?raw';
import locationTreeTableCode from './LocationTreeTable.tsx?raw';

export const patternPages: readonly [PatternPage, PatternPage, PatternPage] = [
    {
        kind: 'pattern',
        slug: 'app-shell',
        group: 'Workplace patterns',
        title: 'Main Navigation Shell',
        summary:
            'Two-tier navigation shell with a 48px top header, auto-collapsing 56px primary rail, collapsible 256px section panel, breadcrumb band, and mobile drill-down drawer.',
        usageNotes:
            'Copy WorkplaceNavigationShell.tsx into your prototype inside WorkplaceThemeProvider. Pass your typed NavNode hierarchy, activeKey, and onNavigate handler. Enable fullBleed for floorplan or map canvases that extend to every edge.',
        file: {
            filename: 'WorkplaceNavigationShell.tsx',
            description:
                'Standalone application shell importing only from react, antd, antd-style, and @ant-design/icons.',
            code: workplaceNavigationShellCode,
        },
        DemoComponent: AppShellPlayground,
    },
    {
        kind: 'pattern',
        slug: 'location-tree-picker',
        group: 'Workplace patterns',
        title: 'Location Tree Picker',
        summary:
            'Searchable spatial hierarchy picker supporting single radio-dot selection, multi-select checkboxes, downward and upward cascade reconciliation, level filtering, and multi-line row alignment.',
        usageNotes:
            'Copy LocationTreePicker.tsx for forms, filters, or modals where users pick regions, campuses, buildings, floors, zones, or rooms. Restrict selectable levels with pickableTypes such as floor and room while keeping parent branches expandable on click.',
        file: {
            filename: 'LocationTreePicker.tsx',
            description:
                'Standalone location hierarchy picker importing only from react, antd, antd-style, and @ant-design/icons.',
            code: locationTreePickerCode,
        },
        DemoComponent: LocationTreePickerPlayground,
    },
    {
        kind: 'pattern',
        slug: 'location-tree-table',
        group: 'Workplace patterns',
        title: 'Location Tree Table',
        summary:
            'Expandable location inventory table with ancestor-preserving search, view density and column visibility controls, keyboard branch navigation, and a resizable details inspector.',
        usageNotes:
            'Copy LocationTreeTable.tsx for portfolio administration pages that display metrics across nested regions, campuses, buildings, floors, zones, and rooms. Click or press Enter on any row to open the details inspector.',
        file: {
            filename: 'LocationTreeTable.tsx',
            description:
                'Standalone hierarchical location table and Splitter/Drawer inspector importing only from react, antd, antd-style, and @ant-design/icons.',
            code: locationTreeTableCode,
        },
        DemoComponent: LocationTreeTablePlayground,
    },
];
