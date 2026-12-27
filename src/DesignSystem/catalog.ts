import type { CatalogPage, CategoryPage, PatternPage } from './catalog.types';
import { patternPages } from './patterns/patternPages';
import { dataDisplayStories } from './stories/dataDisplayStories';
import { dataEntryStories } from './stories/dataEntryStories';
import { feedbackStories } from './stories/feedbackStories';
import { generalStories } from './stories/generalStories';
import { navigationStories } from './stories/navigationStories';

export const PATTERN_PAGES: readonly PatternPage[] = patternPages;

export const CATEGORY_PAGES: readonly CategoryPage[] = [
    {
        kind: 'category',
        slug: 'general',
        group: 'Base components',
        title: 'General & Layout',
        summary: 'Buttons, typography, dividers, flex, space, responsive grid, layout frames, and resizable splitters.',
        stories: generalStories,
    },
    {
        kind: 'category',
        slug: 'navigation',
        group: 'Base components',
        title: 'Navigation',
        summary: 'Breadcrumbs, dropdown menus, inline and horizontal menus, pagination, steppers, and tabs.',
        stories: navigationStories,
    },
    {
        kind: 'category',
        slug: 'data-entry',
        group: 'Base components',
        title: 'Data Entry',
        summary: 'Inputs, selects, auto-complete, checkboxes, radios, switches, date/time/color pickers, uploads, and forms.',
        stories: dataEntryStories,
    },
    {
        kind: 'category',
        slug: 'data-display',
        group: 'Base components',
        title: 'Data Display',
        summary: 'Tables, cards, pill tags, badges, avatars, descriptions, collapse, segmented, overlays, trees, lists, and QR codes.',
        stories: dataDisplayStories,
    },
    {
        kind: 'category',
        slug: 'feedback',
        group: 'Base components',
        title: 'Feedback',
        summary: 'Alerts, modals, drawers, context-aware messages and notifications, popconfirms, progress, results, skeletons, and spinners.',
        stories: feedbackStories,
    },
];

export const CATALOG_PAGES: readonly CatalogPage[] = [
    {
        kind: 'setup',
        slug: 'setup',
        group: 'Foundation',
        title: 'Theme & Lovable Setup',
        summary: 'Install packages, adopt the Ant Design v6 theme, and copy the starter prompt for Lovable.',
    },
    ...PATTERN_PAGES,
    ...CATEGORY_PAGES,
];
