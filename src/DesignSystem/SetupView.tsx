import { Card, Descriptions, Flex, Tabs, Tag, Typography, theme } from 'antd';
import type { DescriptionsProps, TabsProps } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';
import { Link } from 'react-router';
import { Path } from '../router/paths';
import { CodeBlock } from './CodeBlock';
import { CopyButton } from './CopyButton';
import { CATEGORY_PAGES, PATTERN_PAGES } from './catalog';
import { GOOGLE_SANS_LINK, LOVABLE_SETUP_PROMPT, REQUIRED_PACKAGES, THEME_FILES } from './lovablePrompt';
import { useDesignSystemStyles } from './useDesignSystemStyles';

const { Title, Text, Paragraph } = Typography;

const WORKFLOW_STEPS = [
    {
        title: 'Copy the Theme Setup Prompt into Lovable',
        detail: 'Installs Ant Design v6, cleans starter CSS resets, loads Google Sans Flex, creates the 3 theme files verbatim, and wraps <App /> in WorkplaceThemeProvider.',
    },
    {
        title: 'Explore Patterns & Base Components',
        detail: 'Test interactive components in light mode, dark mode, or custom tenant palettes using the toolbar above.',
    },
    {
        title: 'Copy any component TSX or Lovable Prompt into your prototype',
        detail: 'Every pattern and component story includes its full TSX source and a ready-to-paste Lovable prompt.',
    },
] as const;

const swatchStyle = (color: string, borderColor: string) => ({
    display: 'inline-block',
    width: 12,
    height: 12,
    borderRadius: '50%',
    backgroundColor: color,
    border: `1px solid ${borderColor}`,
    flex: 'none' as const,
});

export const SetupView = () => {
    const { styles } = useDesignSystemStyles();
    const { token } = theme.useToken();

    const statusSwatches = [
        { label: 'Success', color: token.colorSuccess },
        { label: 'Warning', color: token.colorWarning },
        { label: 'Error', color: token.colorError },
        { label: 'Info', color: token.colorInfo },
    ];

    const ruleItems: DescriptionsProps['items'] = [
        {
            key: 'heights',
            label: 'Control heights',
            children: `${token.controlHeightLG}px large (controlHeightLG), ${token.controlHeight}px default (controlHeight), ${token.controlHeightSM}px small (controlHeightSM)`,
        },
        {
            key: 'brand',
            label: 'Active primary',
            children: (
                <Flex align="center" gap={8} wrap>
                    <span style={swatchStyle(token.colorPrimary, token.colorSplit)} />
                    <Text code>{token.colorPrimary}</Text>
                    <Text type="secondary">live token.colorPrimary</Text>
                </Flex>
            ),
        },
        {
            key: 'status',
            label: 'Status ramps',
            children: (
                <Flex align="center" gap={12} wrap>
                    {statusSwatches.map((swatch) => (
                        <Flex key={swatch.label} align="center" gap={6}>
                            <span style={swatchStyle(swatch.color, token.colorSplit)} />
                            <Text style={{ fontSize: 13 }}>
                                {swatch.label} <Text code>{swatch.color}</Text>
                            </Text>
                        </Flex>
                    ))}
                </Flex>
            ),
        },
        {
            key: 'tag',
            label: 'Outlined pill Tag',
            children: (
                <Flex align="center" gap={8} wrap>
                    <Tag color="success">Active</Tag>
                    <Tag color="processing">Syncing</Tag>
                    <Text type="secondary">ConfigProvider sets variant=&quot;outlined&quot; and pill radius</Text>
                </Flex>
            ),
        },
        {
            key: 'spin',
            label: 'Circle Spin',
            children: 'ConfigProvider pins <LoadingOutlined spin /> globally with 20px default and 14px small size',
        },
        {
            key: 'feedback',
            label: 'App.useApp() & styling',
            children:
                'Call App.useApp() for message, notification, and modal; style surfaces via antd-style createStyles and theme.useToken()',
        },
    ];

    const tabItems: TabsProps['items'] = [
        ...THEME_FILES.map((file) => ({
            key: file.filename,
            label: file.filename.replace('src/theme/', ''),
            children: <CodeBlock filename={file.filename} description={file.description} code={file.code} />,
        })),
        {
            key: 'lovable-setup-prompt',
            label: 'Lovable Setup Prompt (.md)',
            children: (
                <CodeBlock
                    filename="LOVABLE_THEME_SETUP.md"
                    description="Complete Markdown prompt generated from the live theme source files above."
                    copyLabel="Copy Prompt"
                    code={LOVABLE_SETUP_PROMPT}
                />
            ),
        },
    ];

    return (
        <div className={styles.pageStack}>
            <div className={styles.heroCard}>
                <Flex justify="space-between" align="flex-start" gap={16} wrap>
                    <Flex vertical gap={6} style={{ maxWidth: 680 }}>
                        <Flex align="center" gap={8} wrap>
                            <Tag color="processing">Foundation</Tag>
                            <Tag>Ant Design v6</Tag>
                        </Flex>
                        <Title level={2} style={{ margin: 0 }}>
                            Design System for Lovable Prototypes
                        </Title>
                        <Paragraph type="secondary" style={{ margin: 0 }}>
                            Paste one setup prompt into Lovable to adopt the Ant Design v6 theme, typography, and dark
                            or tenant color modes, then drop any pattern or component story straight into your
                            prototype.
                        </Paragraph>
                    </Flex>

                    <CopyButton
                        type="primary"
                        size="large"
                        text={LOVABLE_SETUP_PROMPT}
                        feedback="Copied Lovable Theme Setup Prompt"
                        label="Copy Lovable Theme Setup Prompt"
                        copiedLabel="Copied Setup Prompt"
                    />
                </Flex>

                <div className={styles.stepsGrid}>
                    {WORKFLOW_STEPS.map((item, index) => (
                        <div key={item.title} className={styles.stepCard}>
                            <Flex align="center" gap={8}>
                                <span className={styles.stepNumber}>{index + 1}</span>
                                <Text strong>{item.title}</Text>
                            </Flex>
                            <Text type="secondary" style={{ fontSize: 13 }}>
                                {item.detail}
                            </Text>
                        </div>
                    ))}
                </div>
            </div>

            <Card title="Installation & font setup" variant="outlined">
                <Flex vertical gap={16}>
                    <CodeBlock
                        filename="terminal"
                        description="1. Install required npm packages"
                        copyLabel="Copy command"
                        showLineCount={false}
                        code={REQUIRED_PACKAGES}
                    />
                    <CodeBlock
                        filename="index.html"
                        description="2. Add Google Sans Flex to index.html <head>"
                        copyLabel="Copy HTML"
                        showLineCount={false}
                        code={GOOGLE_SANS_LINK}
                    />
                </Flex>
            </Card>

            <Card title="Design rules & token highlights" variant="outlined">
                <Descriptions bordered size="small" column={{ xs: 1, sm: 1, md: 1, lg: 2 }} items={ruleItems} />
            </Card>

            <Card title="Live theme files & Lovable setup prompt" variant="outlined">
                <Tabs items={tabItems} />
            </Card>

            <Flex vertical gap={12}>
                <Title level={4} style={{ margin: 0 }}>
                    Navigation & location patterns
                </Title>
                <div className={styles.directoryGrid}>
                    {PATTERN_PAGES.map((page) => (
                        <Link
                            key={page.slug}
                            to={`${Path.DesignSystem}/${page.slug}`}
                            className={styles.directoryLink}
                        >
                            <Card
                                hoverable
                                variant="outlined"
                                title={page.title}
                                extra={<Tag color="processing">{page.file.filename}</Tag>}
                            >
                                <Flex vertical justify="space-between" gap={12}>
                                    <Text type="secondary">{page.summary}</Text>
                                    <Flex align="center" gap={6}>
                                        <Text strong style={{ color: 'inherit', fontSize: 13 }}>
                                            Open pattern
                                        </Text>
                                        <ArrowRightOutlined style={{ fontSize: 12 }} />
                                    </Flex>
                                </Flex>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Flex>

            <Flex vertical gap={12}>
                <Title level={4} style={{ margin: 0 }}>
                    Base components
                </Title>
                <div className={styles.directoryGrid}>
                    {CATEGORY_PAGES.map((page) => (
                        <Link
                            key={page.slug}
                            to={`${Path.DesignSystem}/${page.slug}`}
                            className={styles.directoryLink}
                        >
                            <Card
                                hoverable
                                variant="outlined"
                                title={page.title}
                                extra={<Tag>{page.stories.length} stories</Tag>}
                            >
                                <Flex vertical justify="space-between" gap={12}>
                                    <Text type="secondary">{page.summary}</Text>
                                    <Flex align="center" gap={6}>
                                        <Text strong style={{ color: 'inherit', fontSize: 13 }}>
                                            Browse {page.title.toLowerCase()}
                                        </Text>
                                        <ArrowRightOutlined style={{ fontSize: 12 }} />
                                    </Flex>
                                </Flex>
                            </Card>
                        </Link>
                    ))}
                </div>
            </Flex>
        </div>
    );
};
