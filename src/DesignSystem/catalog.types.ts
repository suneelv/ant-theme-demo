import type { ComponentType } from 'react';

export type CatalogGroup = 'Foundation' | 'Workplace patterns' | 'Base components';

export interface CodeFile {
    filename: string;
    description: string;
    code: string;
}

export interface ComponentStory {
    id: string;
    title: string;
    antdExports: readonly [string, ...string[]];
    summary: string;
    workplaceUsage: string;
    filename: string;
    code: string;
    Component: ComponentType;
}

export interface SetupPage {
    kind: 'setup';
    slug: 'setup';
    group: 'Foundation';
    title: string;
    summary: string;
}

export interface PatternPage {
    kind: 'pattern';
    slug: 'app-shell' | 'location-tree-picker' | 'location-tree-table';
    group: 'Workplace patterns';
    title: string;
    summary: string;
    usageNotes: string;
    file: CodeFile;
    DemoComponent: ComponentType;
}

export interface CategoryPage {
    kind: 'category';
    slug: 'general' | 'navigation' | 'data-entry' | 'data-display' | 'feedback';
    group: 'Base components';
    title: string;
    summary: string;
    stories: readonly [ComponentStory, ...ComponentStory[]];
}

export type CatalogPage = SetupPage | PatternPage | CategoryPage;
