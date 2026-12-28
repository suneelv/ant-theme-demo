import { useState } from 'react';
import { Button, Flex, Typography } from 'antd';
import { CodeOutlined } from '@ant-design/icons';
import { createStyles } from 'antd-style';
import { CopyButton } from './CopyButton';

const { Text } = Typography;

export type CodeExpansion = 'always' | 'expanded' | 'collapsed';

export interface CodeBlockProps {
    filename: string;
    code: string;
    description?: string;
    copyLabel?: string;
    showLineCount?: boolean;
    expansion?: CodeExpansion;
    lovablePrompt?: string | (() => string);
}

const defaultCopyLabel = (filename: string): string => {
    if (filename.endsWith('.tsx')) return 'Copy TSX';
    if (filename.endsWith('.ts')) return 'Copy TS';
    return 'Copy';
};

const useCodeBlockStyles = createStyles(({ token, css }) => ({
    card: css`
        border: ${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary};
        border-radius: ${token.borderRadiusLG}px;
        background: ${token.colorBgContainer};
        overflow: hidden;
    `,
    header: css`
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: ${token.marginSM}px;
        padding: ${token.paddingXS}px ${token.padding}px;
        background: ${token.colorBgElevated};
    `,
    headerExpanded: css`
        border-bottom: ${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary};
    `,
    meta: css`
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
    `,
    filenameRow: css`
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: ${token.marginXS}px;
    `,
    filename: css`
        font-family: ${token.fontFamilyCode};
        font-size: ${token.fontSizeSM}px;
        font-weight: ${token.fontWeightStrong};
        color: ${token.colorText};
    `,
    lineCount: css`
        font-family: ${token.fontFamilyCode};
        font-size: ${token.fontSizeSM}px;
        color: ${token.colorTextTertiary};
    `,
    pre: css`
        margin: 0;
        padding: ${token.padding}px;
        max-height: 460px;
        overflow: auto;
        background: ${token.colorFillQuaternary};
        color: ${token.colorText};
        font-family: ${token.fontFamilyCode};
        font-size: ${token.fontSizeSM}px;
        line-height: 1.6;
        tab-size: 4;
    `,
}));

export const CodeBlock = ({
    filename,
    code,
    description,
    copyLabel,
    showLineCount = true,
    expansion = 'always',
    lovablePrompt,
}: CodeBlockProps) => {
    const { styles, cx } = useCodeBlockStyles();
    const [open, setOpen] = useState(expansion !== 'collapsed');

    const collapsible = expansion !== 'always';
    const isExpanded = collapsible ? open : true;
    const trimmedCode = code.trimEnd();
    const lineCount = trimmedCode.length === 0 ? 0 : trimmedCode.split('\n').length;

    return (
        <div className={styles.card}>
            <div className={cx(styles.header, isExpanded && styles.headerExpanded)}>
                <div className={styles.meta}>
                    <div className={styles.filenameRow}>
                        <span className={styles.filename}>{filename}</span>
                        {showLineCount ? (
                            <span className={styles.lineCount}>
                                {lineCount} {lineCount === 1 ? 'line' : 'lines'}
                            </span>
                        ) : null}
                    </div>
                    {description ? (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                            {description}
                        </Text>
                    ) : null}
                </div>

                <Flex align="center" gap={8} wrap>
                    {lovablePrompt ? (
                        <CopyButton
                            size="small"
                            text={lovablePrompt}
                            feedback={`Copied Lovable prompt for ${filename}`}
                            label="Copy for Lovable"
                        />
                    ) : null}
                    <CopyButton
                        size="small"
                        text={trimmedCode}
                        feedback={`Copied ${filename}`}
                        label={copyLabel ?? defaultCopyLabel(filename)}
                    />
                    {collapsible ? (
                        <Button
                            size="small"
                            type="text"
                            icon={<CodeOutlined />}
                            onClick={() => setOpen((prev) => !prev)}
                        >
                            {open ? 'Hide code' : 'Show code'}
                        </Button>
                    ) : null}
                </Flex>
            </div>

            {isExpanded ? (
                <pre className={styles.pre}>
                    <code>{trimmedCode}</code>
                </pre>
            ) : null}
        </div>
    );
};
