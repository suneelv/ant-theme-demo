import themeTypesRaw from '../theme/theme.types.ts?raw';
import themeRaw from '../theme/theme.ts?raw';
import providerRaw from '../theme/WorkplaceThemeProvider.tsx?raw';
import type { CodeFile } from './catalog.types';

export const REQUIRED_PACKAGES = 'npm install antd @ant-design/icons antd-style @ant-design/fast-color dayjs';

export const GOOGLE_SANS_LINK = `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
    href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:wght@400;500;600&display=swap"
    rel="stylesheet"
/>`;

export const THEME_FILES: readonly [CodeFile, CodeFile, CodeFile] = [
    {
        filename: 'src/theme/theme.types.ts',
        description: 'ColorMode constants, runtime type guard, and tenant ColorSchema contract.',
        code: themeTypesRaw,
    },
    {
        filename: 'src/theme/theme.ts',
        description:
            'Ant Design v6 teal palette, status ramps, raised 48/40/32px control scale, dark seed preservation, and tenant theme builder.',
        code: themeRaw,
    },
    {
        filename: 'src/theme/WorkplaceThemeProvider.tsx',
        description:
            'Root provider wiring ConfigProvider, outlined pill Tags, circle Spin indicator, thin scrollbars, focus rings, and App context.',
        code: providerRaw,
    },
];

const codeFenceLanguage = (filename: string): 'ts' | 'tsx' => (filename.endsWith('.ts') ? 'ts' : 'tsx');

const formatCodeFileSection = (file: CodeFile): string =>
    [
        `### \`${file.filename}\``,
        file.description,
        '',
        `\`\`\`${codeFenceLanguage(file.filename)}`,
        file.code.trimEnd(),
        '```',
    ].join('\n');

export const LOVABLE_SETUP_PROMPT = [
    '# Configure Ant Design v6 Design System Theme',
    '',
    'Configure this project to use Ant Design v6 with the exact design system theme, typography, and layout conventions below.',
    '',
    '## 1. Install packages',
    '',
    '```bash',
    REQUIRED_PACKAGES,
    '```',
    '',
    '## 2. Clean up starter CSS and load Google Sans Flex',
    '',
    '1. Add these `<link>` tags inside `<head>` in `index.html`:',
    '',
    '```html',
    GOOGLE_SANS_LINK,
    '```',
    '',
    '2. Remove default starter `App.css` `#root` `max-width`, `padding`, and `text-align: center` rules, and set full-viewport base styles in `src/index.css`:',
    '',
    '```css',
    'html, body, #root {',
    '    height: 100%;',
    '    margin: 0;',
    '}',
    '```',
    '',
    '3. If the project includes Tailwind CSS, disable Tailwind Preflight (`corePlugins: { preflight: false }` in `tailwind.config.*` or remove `@tailwind base` / starter button resets) so Tailwind does not strip Ant Design button fills, and build UI with `antd` components rather than mixing `shadcn/ui` primitives.',
    '',
    '## 3. Create the three theme files verbatim',
    '',
    'Write these files at the exact paths below without modifying tokens or component overrides:',
    '',
    ...THEME_FILES.map((file) => `${formatCodeFileSection(file)}\n`),
    '## 4. Wrap `<App />` in `<WorkplaceThemeProvider>` in `src/main.tsx`',
    '',
    '```tsx',
    "import { StrictMode } from 'react';",
    "import { createRoot } from 'react-dom/client';",
    "import App from './App';",
    "import { WorkplaceThemeProvider } from './theme/WorkplaceThemeProvider';",
    "import { ColorMode } from './theme/theme.types';",
    "import './index.css';",
    '',
    "createRoot(document.getElementById('root')!).render(",
    '    <StrictMode>',
    '        <WorkplaceThemeProvider colorMode={ColorMode.Light}>',
    '            <App />',
    '        </WorkplaceThemeProvider>',
    '    </StrictMode>,',
    ');',
    '```',
    '',
    '## 5. Follow these Ant Design v6 rules on every screen',
    '',
    '- Control heights: default controls are `40px`, `size="large"` is `48px`, and `size="small"` is `32px`. Use default height in forms and primary toolbars, `small` in dense table toolbars, and `large` for hero actions.',
    '- Theme tokens: primary brand teal is `#008188` in light mode and `#33b9b7` in dark mode. Read colors, spacing, borders, and radii from `createStyles` in `antd-style` or `theme.useToken()` instead of hardcoded hex values.',
    "- Tags: `ConfigProvider` configures `Tag` as an outlined pill via `tag={{ variant: 'outlined' }}` and `borderRadiusSM: 999999`. Use `variant=\"filled\"` or `variant=\"solid\"` only when emphasis requires it.",
    '- Spinners: `ConfigProvider` sets the circle `<LoadingOutlined spin />` indicator globally on `<Spin />`.',
    '- Feedback overlays: always read `const { message, notification, modal } = App.useApp()` instead of calling static toast or modal helpers.',
    '- Ant Design v6 props: pass `title` on `Alert`, `variant="outlined"` or `variant="borderless"` on `Card`, `variant` on `Tag`, `orientation="vertical"` on `Divider` and `Space`, `destroyOnHidden` on `Drawer` and `Modal`, and valid `Flex` `gap` values (`"small"`, `"middle"`, `"large"`, or pixel numbers).',
].join('\n');

export const buildLovableComponentPrompt = (params: {
    title: string;
    summary: string;
    file: CodeFile;
    usageNotes?: string;
}) => {
    const sections = [`# Use Design System Component: ${params.title}`, '', params.summary];

    if (params.usageNotes) {
        sections.push('', '## Usage notes', '', params.usageNotes);
    }

    sections.push(
        '',
        '## Implementation rules',
        '',
        '- Keep `<WorkplaceThemeProvider>` active at the app root so tokens, 48/40/32px control heights, outlined pill tags, and circle spinners match the design system.',
        '- Style custom containers with `createStyles` from `antd-style` or `theme.useToken()` tokens rather than hardcoded hex colors.',
        '- Trigger toasts and confirmation dialogs through `App.useApp()` for `message`, `notification`, and `modal`.',
        '- Use Ant Design v6 props only: `Alert` `title`, `Card` `variant`, `Tag` `variant`, `Divider` and `Space` `orientation`, and `Drawer` `destroyOnHidden`.',
        '',
        '## Reference source',
        '',
        `${formatCodeFileSection(params.file)}\n`,
        'Adapt the domain data and event handlers to my prototype while preserving the component hierarchy, layout tokens, and interaction states above.',
    );

    return sections.join('\n');
};
