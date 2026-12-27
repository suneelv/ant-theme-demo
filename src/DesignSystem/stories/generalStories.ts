import { bindStories } from './bindStoryDemos';

export const generalStories = bindStories([
    {
        demo: 'general/ButtonDemo',
        id: 'button',
        title: 'Button',
        antdExports: ['Button'],
        summary:
            'Raised 48px, 40px, and 32px control heights with brand teal fills, #eb1212 danger tones, and pinned 18px, 16px, and 14px icon-only glyphs.',
        workplaceUsage:
            'Use primary buttons for the single main action in a toolbar or dialog, default or outlined buttons for secondary actions, and icon-only buttons for compact row tools.',
    },
    {
        demo: 'general/TypographyDemo',
        id: 'typography',
        title: 'Typography',
        antdExports: ['Typography'],
        summary:
            'Heading scale, semantic status text tones, higher-contrast secondary and disabled text alphas, inline code badges, copyable paths, and clamped paragraphs.',
        workplaceUsage:
            'Use Title levels 2 through 5 for page and card hierarchy, Text secondary for location breadcrumbs and metadata, and two-row ellipsis Paragraph with tooltips for long descriptions.',
    },
    {
        demo: 'general/DividerDemo',
        id: 'divider',
        title: 'Divider',
        antdExports: ['Divider'],
        summary:
            'Solid and dashed horizontal rules, start-aligned section dividers, and vertical inline action separators painted with the 6% alpha colorSplit token.',
        workplaceUsage:
            'Separate summary sections inside detail drawers with horizontal dividers and group compact inline row actions with vertical orientation dividers.',
    },
    {
        demo: 'general/FlexDemo',
        id: 'flex',
        title: 'Flex',
        antdExports: ['Flex', 'theme'],
        summary: 'One-dimensional horizontal and vertical CSS flexbox layouts driven by theme spacing tokens.',
        workplaceUsage:
            'Build page toolbars with space-between alignment, wrapping filter tag bars, and vertical stacks spaced with token margins from theme.useToken().',
    },
    {
        demo: 'general/SpaceDemo',
        id: 'space',
        title: 'Space',
        antdExports: ['Space'],
        summary:
            'Uniformly gapped horizontal and vertical groups, plus Space.Compact and Space.Addon for joined inputs and segmented button strips.',
        workplaceUsage:
            'Use Space.Compact with Space.Addon to attach fixed path prefixes and primary action buttons to search inputs without deprecated input addon props.',
    },
    {
        demo: 'general/GridDemo',
        id: 'grid',
        title: 'Grid (Row & Col)',
        antdExports: ['Row', 'Col', 'Grid'],
        summary:
            '24-column responsive grid system with configurable gutters and live viewport breakpoint detection via Grid.useBreakpoint().',
        workplaceUsage:
            'Arrange facility KPI metric cards across 1, 2, or 4 columns at xs, sm, and lg breakpoints while adapting dense controls when screens narrow.',
    },
    {
        demo: 'general/LayoutDemo',
        id: 'layout',
        title: 'Layout',
        antdExports: ['Layout'],
        summary:
            'Structural shell frames featuring a 48px themed Header, collapsible light Sider, and fluid Content region.',
        workplaceUsage:
            'Compose top-level console frames with a 48px header bar and a collapsible sidebar menu for navigating campuses, buildings, and floors.',
    },
    {
        demo: 'general/SplitterDemo',
        id: 'splitter',
        title: 'Splitter',
        antdExports: ['Splitter'],
        summary:
            'Resizable two-pane horizontal container with minimum and maximum width bounds and one-click panel collapse.',
        workplaceUsage:
            'Pair a collapsible device or room list on the left with a live telemetry inspector panel on the right.',
    },
]);
