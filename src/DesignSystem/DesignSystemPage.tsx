import { useMemo } from 'react';
import { Alert, Button, Card, Flex, Tag, Typography } from 'antd';
import { Navigate, useNavigate, useParams } from 'react-router';
import { Path } from '../router/paths';
import { CodeBlock } from './CodeBlock';
import { CopyButton } from './CopyButton';
import { SetupView } from './SetupView';
import { CATALOG_PAGES } from './catalog';
import type { CategoryPage, ComponentStory, PatternPage } from './catalog.types';
import { buildLovableComponentPrompt } from './lovablePrompt';
import { useDesignSystemStyles } from './useDesignSystemStyles';

const { Title, Text, Paragraph } = Typography;

const buildStoryPrompt = (story: ComponentStory): string =>
    buildLovableComponentPrompt({
        title: story.title,
        summary: `${story.summary} Usage guidance: ${story.workplaceUsage}`,
        file: {
            filename: story.filename,
            description: story.summary,
            code: story.code,
        },
    });

const PatternPageView = ({ page }: { page: PatternPage }) => {
    const { styles } = useDesignSystemStyles();

    const lovablePrompt = useMemo(
        () =>
            buildLovableComponentPrompt({
                title: page.title,
                summary: page.summary,
                usageNotes: page.usageNotes,
                file: page.file,
            }),
        [page.file, page.summary, page.title, page.usageNotes],
    );

    const DemoComponent = page.DemoComponent;

    return (
        <div className={styles.pageStack}>
            <Flex justify="space-between" align="flex-start" gap={16} wrap>
                <Flex vertical gap={6} style={{ maxWidth: 720 }}>
                    <Flex align="center" gap={8} wrap>
                        <Tag color="processing">Workplace pattern</Tag>
                        <Tag>{page.file.filename}</Tag>
                    </Flex>
                    <Title level={2} style={{ margin: 0 }}>
                        {page.title}
                    </Title>
                    <Paragraph type="secondary" style={{ margin: 0 }}>
                        {page.summary}
                    </Paragraph>
                </Flex>

                <Flex align="center" gap={8} wrap>
                    <CopyButton
                        type="primary"
                        text={lovablePrompt}
                        feedback={`Copied Lovable prompt for ${page.title}`}
                        label="Copy for Lovable"
                        copiedLabel="Copied for Lovable"
                    />
                    <CopyButton
                        text={page.file.code.trimEnd()}
                        feedback={`Copied ${page.file.filename}`}
                        label="Copy TSX"
                        copiedLabel="Copied TSX"
                    />
                </Flex>
            </Flex>

            <Alert type="info" showIcon title="Using in Lovable" description={page.usageNotes} />

            <Card title="Interactive preview" variant="outlined">
                <DemoComponent />
            </Card>

            <CodeBlock
                filename={page.file.filename}
                description={page.file.description}
                code={page.file.code}
                expansion="expanded"
                lovablePrompt={lovablePrompt}
            />
        </div>
    );
};

const CategoryPageView = ({ page }: { page: CategoryPage }) => {
    const { styles } = useDesignSystemStyles();
    const navigate = useNavigate();

    return (
        <div className={styles.pageStack}>
            <Flex vertical gap={6}>
                <Flex align="center" gap={8} wrap>
                    <Tag>{page.group}</Tag>
                    <Tag color="processing">
                        {page.stories.length} {page.stories.length === 1 ? 'story' : 'stories'}
                    </Tag>
                </Flex>
                <Title level={2} style={{ margin: 0 }}>
                    {page.title}
                </Title>
                <Paragraph type="secondary" style={{ margin: 0 }}>
                    {page.summary}
                </Paragraph>
            </Flex>

            <div className={styles.jumpBar}>
                <Flex align="center" gap={6} wrap>
                    {page.stories.map((story) => (
                        <Button
                            key={story.id}
                            size="small"
                            onClick={() => navigate({ hash: `story-${story.id}` })}
                        >
                            {story.title}
                        </Button>
                    ))}
                </Flex>

                <CopyButton
                    size="small"
                    type="primary"
                    text={() => page.stories.map((story) => buildStoryPrompt(story)).join('\n\n---\n\n')}
                    feedback={`Copied all ${page.stories.length} ${page.title} prompts`}
                    label="Copy all section prompts"
                    copiedLabel="Copied section prompts"
                />
            </div>

            <Flex vertical gap={16}>
                {page.stories.map((story) => {
                    const StoryComponent = story.Component;

                    return (
                        <Card
                            key={story.id}
                            id={`story-${story.id}`}
                            className={styles.storyCard}
                            title={story.title}
                            variant="outlined"
                            extra={
                                <Flex align="center" gap={4} wrap>
                                    {story.antdExports.map((exportName) => (
                                        <Tag key={exportName}>{exportName}</Tag>
                                    ))}
                                </Flex>
                            }
                        >
                            <Flex vertical gap={16}>
                                <Flex vertical gap={4}>
                                    <Text>{story.summary}</Text>
                                    <Text type="secondary" style={{ fontSize: 13 }}>
                                        In the app: {story.workplaceUsage}
                                    </Text>
                                </Flex>

                                <div className={styles.previewStage}>
                                    <StoryComponent />
                                </div>

                                <CodeBlock
                                    filename={story.filename}
                                    description={story.summary}
                                    code={story.code}
                                    expansion="collapsed"
                                    lovablePrompt={() => buildStoryPrompt(story)}
                                />
                            </Flex>
                        </Card>
                    );
                })}
            </Flex>
        </div>
    );
};

export const DesignSystemPage = () => {
    const { slug } = useParams();
    const page = CATALOG_PAGES.find((entry) => entry.slug === slug);

    if (!page) {
        return <Navigate to={`${Path.DesignSystem}/setup`} replace />;
    }

    switch (page.kind) {
        case 'setup':
            return <SetupView />;
        case 'pattern':
            return <PatternPageView page={page} />;
        case 'category':
            return <CategoryPageView page={page} />;
        default: {
            const _exhaustive: never = page;
            return _exhaustive;
        }
    }
};
