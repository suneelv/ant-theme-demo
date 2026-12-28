import { createStyles } from 'antd-style';

export const useDesignSystemStyles = createStyles(({ token, css }) => ({
    shell: css`
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
    `,
    toolbar: css`
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: ${token.marginSM}px;
        padding: ${token.paddingSM}px ${token.paddingLG}px;
        background: ${token.colorBgElevated};
        border-bottom: ${token.lineWidth}px ${token.lineType} ${token.colorSplit};
        flex: none;
    `,
    body: css`
        flex: 1;
        min-height: 0;
        display: flex;
        overflow: hidden;
    `,
    sidebar: css`
        width: 268px;
        flex: none;
        border-inline-end: ${token.lineWidth}px ${token.lineType} ${token.colorSplit};
        background: ${token.colorBgContainer};
        display: flex;
        flex-direction: column;
        overflow: hidden;
    `,
    drawerSidebar: css`
        height: 100%;
        background: ${token.colorBgContainer};
        display: flex;
        flex-direction: column;
        overflow: hidden;
    `,
    sidebarSearch: css`
        padding: ${token.paddingSM}px;
        border-bottom: ${token.lineWidth}px ${token.lineType} ${token.colorSplit};
        flex: none;
    `,
    sidebarNav: css`
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding-block: ${token.paddingXXS}px;

        .ant-menu-inline {
            border-inline-end: none;
        }
    `,
    menuItemRow: css`
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: ${token.marginXS}px;
        width: 100%;
    `,
    menuCount: css`
        font-size: ${token.fontSizeSM}px;
        color: ${token.colorTextTertiary};
        font-variant-numeric: tabular-nums;
    `,
    searchResults: css`
        display: flex;
        flex-direction: column;
        gap: ${token.marginXXS}px;
        padding: ${token.paddingXS}px ${token.paddingSM}px;
    `,
    searchResultButton: css`
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        width: 100%;
        padding: ${token.paddingXS}px ${token.paddingSM}px;
        border: ${token.lineWidth}px ${token.lineType} transparent;
        border-radius: ${token.borderRadius}px;
        background: transparent;
        color: ${token.colorText};
        font-family: inherit;
        text-align: left;
        cursor: pointer;

        &:hover {
            background: ${token.colorFillTertiary};
        }

        &:focus-visible {
            outline: ${token.lineWidthFocus}px solid ${token.colorPrimaryBorder};
            outline-offset: -${token.lineWidthFocus}px;
        }
    `,
    searchResultTitle: css`
        font-size: ${token.fontSize}px;
        font-weight: ${token.fontWeightStrong};
        color: ${token.colorText};
    `,
    searchResultMeta: css`
        font-size: ${token.fontSizeSM}px;
        color: ${token.colorTextTertiary};
    `,
    contentScroller: css`
        flex: 1;
        min-width: 0;
        overflow-y: auto;
        background: ${token.colorFillQuaternary};
    `,
    stage: css`
        max-width: 1180px;
        margin: 0 auto;
        padding: ${token.paddingLG}px;
    `,
    pageStack: css`
        display: flex;
        flex-direction: column;
        gap: ${token.marginLG}px;
    `,
    heroCard: css`
        padding: ${token.paddingLG}px;
        border-radius: ${token.borderRadiusLG}px;
        border: ${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary};
        background: ${token.colorBgContainer};
        display: flex;
        flex-direction: column;
        gap: ${token.marginLG}px;
    `,
    stepsGrid: css`
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: ${token.margin}px;
    `,
    stepCard: css`
        padding: ${token.padding}px;
        border-radius: ${token.borderRadiusLG}px;
        border: ${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary};
        background: ${token.colorFillQuaternary};
        display: flex;
        flex-direction: column;
        gap: ${token.marginXS}px;
    `,
    stepNumber: css`
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: ${token.colorPrimaryBg};
        color: ${token.colorPrimaryText};
        font-size: ${token.fontSizeSM}px;
        font-weight: ${token.fontWeightStrong};
        flex: none;
    `,
    directoryGrid: css`
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: ${token.margin}px;
    `,
    directoryLink: css`
        text-decoration: none;
        color: inherit;
        display: block;
        border-radius: ${token.borderRadiusLG}px;

        &:focus-visible {
            outline: ${token.lineWidthFocus}px solid ${token.colorPrimaryBorder};
            outline-offset: 2px;
        }
    `,
    jumpBar: css`
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: ${token.marginSM}px;
        padding: ${token.paddingSM}px ${token.padding}px;
        border-radius: ${token.borderRadiusLG}px;
        border: ${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary};
        background: ${token.colorBgContainer};
    `,
    storyCard: css`
        scroll-margin-top: ${token.marginLG}px;
    `,
    previewStage: css`
        padding: ${token.paddingLG}px;
        border: ${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary};
        border-radius: ${token.borderRadius}px;
        background: ${token.colorBgContainer};
        overflow-x: auto;
    `,
}));
