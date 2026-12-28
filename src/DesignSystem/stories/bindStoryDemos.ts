import type { ComponentType } from 'react';
import type { ComponentStory } from '../catalog.types';

const demoModules = import.meta.glob<Record<string, ComponentType>>('./*/*Demo.tsx', { eager: true });
const demoSources = import.meta.glob<string>('./*/*Demo.tsx', {
    query: '?raw',
    import: 'default',
    eager: true,
});

export interface StoryDefinition {
    demo: string;
    id: string;
    title: string;
    antdExports: readonly [string, ...string[]];
    summary: string;
    workplaceUsage: string;
}

const bindOne = (definition: StoryDefinition): ComponentStory => {
    const key = `./${definition.demo}.tsx`;
    const exportName = definition.demo.split('/').pop() ?? '';
    const mod = demoModules[key];
    const code = demoSources[key];
    const Component = mod?.[exportName];

    if (!Component || typeof code !== 'string') {
        throw new Error(`Missing standalone story module or source for ${key} (${exportName})`);
    }

    return {
        id: definition.id,
        title: definition.title,
        antdExports: definition.antdExports,
        summary: definition.summary,
        workplaceUsage: definition.workplaceUsage,
        filename: `${exportName}.tsx`,
        code,
        Component,
    };
};

export const bindStories = (
    definitions: readonly [StoryDefinition, ...StoryDefinition[]],
): readonly [ComponentStory, ...ComponentStory[]] => {
    const [first, ...rest] = definitions;
    return [bindOne(first), ...rest.map(bindOne)];
};
