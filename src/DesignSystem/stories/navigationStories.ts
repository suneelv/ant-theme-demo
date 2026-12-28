import { bindStories } from './bindStoryDemos';

export const navigationStories = bindStories([
    {
        demo: 'navigation/BreadcrumbDemo',
        id: 'breadcrumb',
        title: 'Breadcrumb',
        antdExports: ['Breadcrumb'],
        summary:
            'Hierarchical location trail supporting home icons, clickable ancestors, and inline dropdown menus for sibling switching or collapsed segments.',
        workplaceUsage:
            'Place above page titles so operators can jump up from a sensor or room to its floor, building, or campus.',
    },
    {
        demo: 'navigation/DropdownDemo',
        id: 'dropdown',
        title: 'Dropdown',
        antdExports: ['Dropdown'],
        summary:
            'Compact overlay menus with paddingBlock pinned to 5px, supporting click triggers, icon-only row actions, selectable filters, danger items, and Space.Compact split buttons.',
        workplaceUsage:
            'Attach click-triggered menus to MoreOutlined table row buttons and build primary split actions with Space.Compact, Button, and Dropdown.',
    },
    {
        demo: 'navigation/MenuDemo',
        id: 'menu',
        title: 'Menu',
        antdExports: ['Menu'],
        summary:
            'Primary navigation chrome with 40px row height, 16px icons, 8px icon-to-label gap, transparent inline submenu backgrounds, and 80px collapsed rails.',
        workplaceUsage:
            'Use inline menus inside collapsible sidebars for multi-level building hierarchy navigation and horizontal menus for top-level console areas.',
    },
    {
        demo: 'navigation/PaginationDemo',
        id: 'pagination',
        title: 'Pagination',
        antdExports: ['Pagination'],
        summary:
            'Page navigation strips scaled to the 40px control height across full table controls, compact 32px small variants, and simple steppers.',
        workplaceUsage:
            'Render the full variant with page-size selector, quick jumper, and item range totals below device tables, and use small or simple pagers inside drawers.',
    },
    {
        demo: 'navigation/StepsDemo',
        id: 'steps',
        title: 'Steps',
        antdExports: ['Steps'],
        summary:
            'Multi-step workflow indicators with interactive step switching, small inline rails, error states, and dot rails pinned to 8px and 10px.',
        workplaceUsage:
            'Guide hardware commissioning and zone setup flows, switching to the dot or small variant inside compact inspection panels.',
    },
    {
        demo: 'navigation/TabsDemo',
        id: 'tabs',
        title: 'Tabs',
        antdExports: ['Tabs'],
        summary:
            'Section switchers in line and card styles, with card tab heights pinned to 48px large, 40px default, and 32px small.',
        workplaceUsage:
            'Use line tabs with tabBarExtraContent actions for primary page views and card tabs to switch rooms or sub-panels inside containers.',
    },
]);
