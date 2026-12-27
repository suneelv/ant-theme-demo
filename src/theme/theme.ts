import { theme as antdTheme } from 'antd';
import type { MappingAlgorithm, ThemeConfig } from 'antd';
import { FastColor } from '@ant-design/fast-color';
import { ColorMode, type ColorSchema, type ResolvedColorMode } from './theme.types';

export const WHITE = '#ffffff';
export const BLACK = '#000000';
export const MENU_ICON_SIZE = 16;

const { darkAlgorithm, defaultAlgorithm, getDesignToken } = antdTheme;

const DARK_HEADER_BG = getDesignToken({ algorithm: darkAlgorithm }).colorBgContainer;

const colorWithAlpha = (color: string, alpha: number) => new FastColor(color).setA(alpha).toRgbString();

const teal = {
    1: '#e6f6f6',
    2: '#cceeed',
    3: '#99dcdb',
    4: '#66cac9',
    5: '#33b9b7',
    6: '#008188',
    7: '#006a70',
    8: '#005258',
    9: '#003940',
    10: '#002628',
} as const;

const darkTeal = {
    1: '#001718',
    2: teal[10],
    3: teal[9],
    4: teal[8],
    5: teal[7],
    6: teal[6],
    7: teal[5],
    8: teal[4],
    9: teal[3],
    10: teal[2],
} as const;

const OUTLINE_ALPHA = {
    standard: 0.66,
    strong: 0.88,
} as const;

const MUTED_ALPHA = {
    light: { tertiary: 0.56, quaternary: 0.54 },
    dark: { tertiary: 0.58, quaternary: 0.53 },
} as const;

const SPLIT_ALPHA = 0.06;

const buildMutedText = (
    textBase: string,
    alpha: (typeof MUTED_ALPHA)[keyof typeof MUTED_ALPHA],
): ThemeConfig['token'] => ({
    colorTextTertiary: colorWithAlpha(textBase, alpha.tertiary),
    colorTextQuaternary: colorWithAlpha(textBase, alpha.quaternary),
});

export const brand = {
    blue: '#005295',
    teal: teal[6],
} as const;

const status = {
    success: { bg: '#dbf6ed', bgHover: '#6cd0ae', base: '#049967', deep: '#04724d' },
    warning: { bg: '#fff6d9', bgHover: '#ffc44b', base: '#c78600', deep: '#754f03' },
    error: { bg: '#ffe5e5', bgHover: '#f19191', base: '#eb1212', deep: '#ae0808' },
    info: { bg: '#e5f2ff', bgHover: '#c7e0f9', base: '#0879e2', deep: brand.blue },
} as const;

const FONT_FAMILY = "'Google Sans Flex', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const LINE_WIDTH_FOCUS = 2;
const DRAWER_LINE_WIDTH_FOCUS = 4;
const ANT_CONTROL_HEIGHT = 32;

const CONTROL_HEIGHT = 40;
const CONTROL_HEIGHT_LG = 48;
const CONTROL_HEIGHT_SM = 32;
const CONTROL_HEIGHT_XS = 24;

const CONTROL_INTERACTIVE_SIZE = 16;

const TAG_PILL_RADIUS = 999999;

const HEADER_HEIGHT = 48;
const HEADER_PADDING_INLINE = 4;

const MENU_ICON_GAP = 8;
const MENU_ITEM_RADIUS = 8;

const baseToken: ThemeConfig['token'] = {
    fontFamily: FONT_FAMILY,
    lineWidthFocus: LINE_WIDTH_FOCUS,

    controlHeight: CONTROL_HEIGHT,
    controlHeightLG: CONTROL_HEIGHT_LG,
    controlHeightSM: CONTROL_HEIGHT_SM,
    controlHeightXS: CONTROL_HEIGHT_XS,
    controlInteractiveSize: CONTROL_INTERACTIVE_SIZE,
};

const sharedLightToken: ThemeConfig['token'] = {
    colorBgLayout: WHITE,

    ...buildMutedText(BLACK, MUTED_ALPHA.light),
    colorSplit: colorWithAlpha(BLACK, SPLIT_ALPHA),

    colorSuccess: status.success.base,
    colorWarning: status.warning.base,
    colorError: status.error.base,
    colorInfo: status.info.base,

    colorSuccessBg: status.success.bg,
    colorSuccessBgHover: status.success.bgHover,
    colorSuccessBorder: status.success.base,
    colorSuccessBorderHover: status.success.deep,
    colorSuccessHover: status.success.deep,
    colorSuccessActive: status.success.deep,
    colorSuccessTextHover: status.success.deep,
    colorSuccessTextActive: status.success.deep,

    colorWarningBg: status.warning.bg,
    colorWarningBgHover: status.warning.bgHover,
    colorWarningBorder: status.warning.base,
    colorWarningBorderHover: status.warning.deep,
    colorWarningHover: status.warning.deep,
    colorWarningActive: status.warning.deep,
    colorWarningTextHover: status.warning.deep,
    colorWarningTextActive: status.warning.deep,
    colorWarningOutline: colorWithAlpha(status.warning.bgHover, OUTLINE_ALPHA.standard),

    colorErrorBg: status.error.bg,
    colorErrorBgHover: status.error.bgHover,
    colorErrorBorder: status.error.base,
    colorErrorBorderHover: status.error.deep,
    colorErrorHover: status.error.deep,
    colorErrorActive: status.error.deep,
    colorErrorTextHover: status.error.deep,
    colorErrorTextActive: status.error.deep,
    colorErrorOutline: colorWithAlpha(status.error.base, OUTLINE_ALPHA.standard),

    colorInfoBg: status.info.bg,
    colorInfoBgHover: status.info.bgHover,
    colorInfoBorder: status.info.base,
    colorInfoBorderHover: status.info.deep,
    colorInfoHover: status.info.deep,
    colorInfoActive: status.info.deep,
    colorInfoTextHover: status.info.deep,
    colorInfoTextActive: status.info.deep,
};

const sharedDarkToken: ThemeConfig['token'] = {
    colorSuccess: status.success.bgHover,
    colorSuccessBg: status.success.deep,
    colorSuccessBgHover: status.success.base,
    colorSuccessBorder: status.success.bgHover,
    colorSuccessBorderHover: status.success.bg,
    colorSuccessHover: status.success.bg,
    colorSuccessActive: status.success.bg,
    colorSuccessText: status.success.bgHover,
    colorSuccessTextHover: status.success.bg,
    colorSuccessTextActive: status.success.bg,

    colorWarning: status.warning.bgHover,
    colorWarningBg: status.warning.deep,
    colorWarningBgHover: status.warning.bgHover,
    colorWarningBorder: status.warning.bgHover,
    colorWarningBorderHover: status.warning.bg,
    colorWarningHover: status.warning.bg,
    colorWarningActive: status.warning.bg,
    colorWarningText: status.warning.bgHover,
    colorWarningTextHover: status.warning.bg,
    colorWarningTextActive: status.warning.bg,
    colorWarningOutline: colorWithAlpha(status.warning.bgHover, OUTLINE_ALPHA.standard),

    colorError: status.error.bgHover,
    colorErrorBg: status.error.deep,
    colorErrorBgHover: status.error.bgHover,
    colorErrorBorder: status.error.bgHover,
    colorErrorBorderHover: status.error.bg,
    colorErrorHover: status.error.bg,
    colorErrorActive: status.error.bg,
    colorErrorText: status.error.bgHover,
    colorErrorTextHover: status.error.bg,
    colorErrorTextActive: status.error.bg,
    colorErrorOutline: colorWithAlpha(status.error.base, OUTLINE_ALPHA.strong),

    colorInfo: status.info.bgHover,
    colorInfoBg: status.info.deep,
    colorInfoBgHover: status.info.bgHover,
    colorInfoBorder: status.info.base,
    colorInfoBorderHover: status.info.bgHover,
    colorInfoHover: status.info.bg,
    colorInfoActive: status.info.bg,
    colorInfoText: status.info.bgHover,
    colorInfoTextHover: status.info.bg,
    colorInfoTextActive: status.info.bg,

    ...buildMutedText(WHITE, MUTED_ALPHA.dark),
    colorSplit: colorWithAlpha(WHITE, SPLIT_ALPHA),
};

/* antd's darkAlgorithm recomputes seed colours (primary, link, status) in antd/es/theme/util/alias.js
   and caches themes by algorithm array reference, so one shared second-step algorithm restores the seeds. */
const darkSeedBases = {
    colorSuccess: status.success.bgHover,
    colorWarning: status.warning.bgHover,
    colorError: status.error.bgHover,
    colorInfo: status.info.bgHover,
};

const darkAlgorithms: MappingAlgorithm[] = [
    darkAlgorithm,
    (seed, derived) => ({
        ...(derived ?? darkAlgorithm(seed)),
        ...darkSeedBases,
        colorPrimary: seed.colorPrimary,
        colorLink: seed.colorLink,
    }),
];

const brandLightToken: ThemeConfig['token'] = {
    colorPrimaryBg: teal[1],
    colorPrimaryBgHover: teal[2],
    colorPrimaryBorder: teal[3],
    colorPrimaryBorderHover: teal[4],
    colorPrimaryHover: teal[7],
    colorPrimaryActive: teal[5],
    colorPrimaryText: brand.teal,
    colorPrimaryTextHover: teal[7],
    colorPrimaryTextActive: teal[5],

    colorLinkHover: teal[7],
    colorLinkActive: teal[5],

    controlItemBgActive: teal[1],
    controlItemBgActiveHover: teal[2],
    controlOutline: colorWithAlpha(brand.teal, OUTLINE_ALPHA.standard),
};

const darkPrimary = darkTeal[7];
const DARK_SOLID_TEXT_ALPHA = 0.88;

const brandDarkToken: ThemeConfig['token'] = {
    colorPrimaryBg: darkTeal[3],
    colorPrimaryBgHover: darkTeal[5],
    colorPrimaryBorder: darkTeal[8],
    colorPrimaryBorderHover: darkTeal[7],
    colorPrimaryHover: darkTeal[8],
    colorPrimaryActive: darkTeal[9],
    colorPrimaryText: darkPrimary,
    colorPrimaryTextHover: darkTeal[8],
    colorPrimaryTextActive: darkTeal[9],

    colorLinkHover: darkTeal[8],
    colorLinkActive: darkTeal[9],

    controlItemBgActive: darkTeal[3],
    controlItemBgActiveHover: darkTeal[5],
    controlOutline: colorWithAlpha(darkPrimary, OUTLINE_ALPHA.strong),

    colorTextLightSolid: colorWithAlpha(BLACK, DARK_SOLID_TEXT_ALPHA),
};

const buildTenantLightToken = (colors: ColorSchema): ThemeConfig['token'] => ({
    controlOutline: colorWithAlpha(colors.primary, OUTLINE_ALPHA.standard),
});

const buildTenantDarkToken = (colors: ColorSchema): ThemeConfig['token'] => ({
    controlOutline: colorWithAlpha(colors.primary, OUTLINE_ALPHA.strong),
});

type ComponentsConfig = NonNullable<ThemeConfig['components']>;
type ComponentTokens = NonNullable<ComponentsConfig[keyof ComponentsConfig]>;

interface ComponentVariants<T> {
    light: () => T;
    dark: () => T;
    tenantLight: (colors: ColorSchema) => T;
    tenantDark: (colors: ColorSchema) => T;
}

type ThemedComponents = {
    [K in keyof ComponentsConfig]?: ComponentVariants<NonNullable<ComponentsConfig[K]>>;
};

const inputMetrics = {
    inputFontSizeSM: 12,
};

const pickerMetrics = {
    ...inputMetrics,
    cellWidth: 36,
    cellHeight: 24,
    textHeight: 40,
    timeColumnWidth: 56,
    withoutTimeCellHeight: 66,
};

const baseComponents = {
    Button: {
        onlyIconSize: 16,
        onlyIconSizeSM: 14,
        onlyIconSizeLG: 18,
    },
    Layout: {
        headerHeight: HEADER_HEIGHT,
        headerPadding: `0 ${HEADER_PADDING_INLINE}px`,
        triggerHeight: 48,
    },
    Menu: {
        iconSize: MENU_ICON_SIZE,
        collapsedIconSize: MENU_ICON_SIZE,
        iconMarginInlineEnd: MENU_ICON_GAP,
        subMenuItemBg: 'transparent',
        itemHeight: CONTROL_HEIGHT,
        itemBorderRadius: MENU_ITEM_RADIUS,
        subMenuItemBorderRadius: MENU_ITEM_RADIUS,
        collapsedWidth: 80,
        horizontalLineHeight: 40,
    },
    Avatar: {
        textFontSize: 18,
        textFontSizeLG: 24,
    },
    Modal: {
        titleLineHeight: 1.375,
    },
    Radio: {
        dotSize: 8,
    },
    Tag: {
        borderRadiusSM: TAG_PILL_RADIUS,
    },
    Input: inputMetrics,
    InputNumber: { ...inputMetrics, handleWidth: 22 },
    DatePicker: pickerMetrics,
    Switch: {
        trackHeightSM: 16,
        handleSizeSM: 12,
        trackMinWidthSM: 28,
        innerMinMarginSM: 6,
        innerMaxMarginSM: 18,
    },
    Slider: { handleSize: 10, controlSize: 10, handleSizeHover: 12 },
    Rate: { starSize: 20, starSizeSM: 15, starSizeLG: 25 },
    Steps: { dotSize: 8, dotCurrentSize: 10 },
    Spin: { dotSize: 20, dotSizeSM: 14 },
    Tabs: { cardHeight: 40, cardHeightSM: 32, cardHeightLG: 48 },
    Skeleton: { titleHeight: 16, paragraphLiHeight: 16 },
    Dropdown: { paddingBlock: 5 },
    Transfer: { itemPaddingBlock: 5 },
    Upload: { pictureCardSize: 102 },
    Tooltip: { controlHeight: ANT_CONTROL_HEIGHT, colorTextLightSolid: WHITE },
    Drawer: { lineWidthFocus: DRAWER_LINE_WIDTH_FOCUS, paddingLG: 16 },
    Card: { paddingSM: 16 },
    Select: { multipleItemHeight: 24 },
} satisfies ComponentsConfig;

const BUTTON_SHADOW_ALPHA = 0.11;

const TEXT_HOVER_ALPHA = {
    light: 0.06,
    dark: 0.12,
} as const;

const buildButton = (primary: string, textBase: string, textHoverAlpha: number) => ({
    controlOutline: colorWithAlpha(primary, BUTTON_SHADOW_ALPHA),
    colorErrorOutline: colorWithAlpha(status.error.base, BUTTON_SHADOW_ALPHA),
    textHoverBg: colorWithAlpha(textBase, textHoverAlpha),
});

const lightHeader = () => ({ headerBg: WHITE });
const darkHeader = () => ({ headerBg: DARK_HEADER_BG });

const tenantMenu = (colors: ColorSchema) => ({
    itemSelectedBg: colors.primary,
    itemSelectedColor: new FastColor(colors.primary).isDark() ? WHITE : BLACK,
});

const themedComponents = {
    Layout: {
        light: lightHeader,
        dark: darkHeader,
        tenantLight: lightHeader,
        tenantDark: darkHeader,
    },
    Menu: {
        light: () => ({ itemSelectedColor: teal[7] }),
        dark: () => ({ itemSelectedColor: darkTeal[8] }),
        tenantLight: tenantMenu,
        tenantDark: tenantMenu,
    },
    Button: {
        light: () => buildButton(brand.teal, BLACK, TEXT_HOVER_ALPHA.light),
        dark: () => buildButton(brand.teal, WHITE, TEXT_HOVER_ALPHA.dark),
        tenantLight: (colors: ColorSchema) => buildButton(colors.primary, BLACK, TEXT_HOVER_ALPHA.light),
        tenantDark: (colors: ColorSchema) => buildButton(colors.primary, WHITE, TEXT_HOVER_ALPHA.dark),
    },
} satisfies ThemedComponents;

export const mergeComponentsConfig = (base: ComponentsConfig, themed: ComponentsConfig): ComponentsConfig =>
    Object.entries(themed).reduce<ComponentsConfig>(
        (merged, [component, tokens]) => ({
            ...merged,
            [component]: { ...merged[component as keyof ComponentsConfig], ...tokens },
        }),
        base,
    );

const pickVariant = (
    variants: ComponentVariants<ComponentTokens>,
    colors: ColorSchema | null,
    isDark: boolean,
): ComponentTokens => {
    if (colors) return (isDark ? variants.tenantDark : variants.tenantLight)(colors);

    return (isDark ? variants.dark : variants.light)();
};

const buildThemedComponents = (colors: ColorSchema | null, isDark: boolean): ComponentsConfig =>
    Object.entries(themedComponents).reduce<ComponentsConfig>(
        (resolved, [component, variants]) => ({
            ...resolved,
            [component]: pickVariant(variants, colors, isDark),
        }),
        {},
    );

const buildComponents = (colors: ColorSchema | null, isDark: boolean): ThemeConfig['components'] =>
    mergeComponentsConfig(baseComponents, buildThemedComponents(colors, isDark));

export const buildAppTheme = (userColors: ColorSchema | null, colorMode: ResolvedColorMode): ThemeConfig => {
    const isDark = colorMode === ColorMode.Dark;
    const primary = userColors ? userColors.primary : isDark ? darkPrimary : brand.teal;
    const sharedToken = isDark ? sharedDarkToken : sharedLightToken;
    const modeToken = userColors
        ? (isDark ? buildTenantDarkToken : buildTenantLightToken)(userColors)
        : isDark
          ? brandDarkToken
          : brandLightToken;

    return {
        algorithm: isDark ? darkAlgorithms : defaultAlgorithm,
        token: {
            ...baseToken,
            colorPrimary: primary,
            colorLink: primary,
            ...sharedToken,
            ...modeToken,
        },
        components: buildComponents(userColors, isDark),
    };
};
