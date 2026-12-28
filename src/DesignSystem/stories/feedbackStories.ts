import { bindStories } from './bindStoryDemos';

export const feedbackStories = bindStories([
    {
        demo: 'feedback/AlertDemo',
        id: 'alert',
        title: 'Alert',
        antdExports: ['Alert'],
        summary:
            'Inline status callouts outlined in full-saturation status border colors over custom export tint fills, supporting icons, descriptions, actions, and banners.',
        workplaceUsage:
            'Place warning or error alerts at the top of forms and zone inspectors, and use full-bleed banner alerts for scheduled campus maintenance.',
    },
    {
        demo: 'feedback/ModalDemo',
        id: 'modal',
        title: 'Modal',
        antdExports: ['Modal', 'App'],
        summary:
            'Dialog overlays with titleLineHeight pinned to 1.375, 40px footer buttons, destroyOnHidden lifecycle cleanup, and App.useApp() confirmation helpers.',
        workplaceUsage:
            'Use controlled modals for short assignment forms and modal.confirm with danger okButtonProps before decommissioning hardware.',
    },
    {
        demo: 'feedback/DrawerDemo',
        id: 'drawer',
        title: 'Drawer',
        antdExports: ['Drawer'],
        summary:
            'Slide-over side sheets with paddingLG pinned to 16px, 4px focus rings, header extra slots, and sticky action footers.',
        workplaceUsage:
            'Open right-aligned default or large drawers to inspect and edit room or sensor configuration without leaving the floor table.',
    },
    {
        demo: 'feedback/MessageNotificationDemo',
        id: 'app-feedback',
        title: 'App (Message & Notification)',
        antdExports: ['App'],
        summary:
            'Context-aware toast messages and corner notifications dispatched via App.useApp() so status ramps and tenant tokens apply automatically.',
        workplaceUsage:
            'Trigger message toasts after quick saves and corner notifications with title, description, and actions for background device events.',
    },
    {
        demo: 'feedback/PopconfirmDemo',
        id: 'popconfirm',
        title: 'Popconfirm',
        antdExports: ['Popconfirm'],
        summary: 'Lightweight anchored confirmation popover inheriting the 40px button scale and status danger tones.',
        workplaceUsage:
            'Wrap row-level remove or reset buttons in Popconfirm when a full modal dialog would interrupt table scanning.',
    },
    {
        demo: 'feedback/ProgressDemo',
        id: 'progress',
        title: 'Progress',
        antdExports: ['Progress'],
        summary: 'Linear and circular completion meters colored by the theme info, success, and error status ramps.',
        workplaceUsage: 'Track firmware rollouts, bulk CSV imports, and sensor health ratios across floor summaries.',
    },
    {
        demo: 'feedback/ResultDemo',
        id: 'result',
        title: 'Result',
        antdExports: ['Result'],
        summary:
            'Full-state outcome views for completed workflows, warnings, and 403 or 404 access and lookup states.',
        workplaceUsage:
            'Render at the end of hardware commissioning wizards or when a deep link targets a restricted or missing zone.',
    },
    {
        demo: 'feedback/SkeletonDemo',
        id: 'skeleton',
        title: 'Skeleton',
        antdExports: ['Skeleton'],
        summary:
            'Shimmer loading placeholders with titleHeight and paragraphLiHeight pinned to 16px so bars match body copy height.',
        workplaceUsage:
            'Match toolbar and card geometry with Skeleton.Avatar, Skeleton.Input, Skeleton.Button, and paragraph blocks while telemetry loads.',
    },
    {
        demo: 'feedback/SpinDemo',
        id: 'spin',
        title: 'Spin',
        antdExports: ['Spin'],
        summary:
            'Loading spinners inheriting the global ConfigProvider circle indicator across small, default, and large sizes, plus masked containers with description labels.',
        workplaceUsage:
            'Wrap existing telemetry panels in a Spin mask during manual refreshes so layout height does not jump.',
    },
]);
