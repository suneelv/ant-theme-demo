import { useEffect, useMemo, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import { App, ConfigProvider, theme } from 'antd';
import { createGlobalStyle } from 'antd-style';
import { LoadingOutlined } from '@ant-design/icons';
import { buildAppTheme } from './theme';
import { ColorMode, type ColorSchema, type ResolvedColorMode } from './theme.types';

export interface WorkplaceThemeProviderProps {
    children: ReactNode;
    colorMode?: ColorMode;
    tenantColors?: ColorSchema | null;
}

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)';

const canMatchMedia = (): boolean => typeof window !== 'undefined' && typeof window.matchMedia === 'function';

const subscribeColorScheme = (onChange: () => void) => {
    if (!canMatchMedia()) {
        return () => undefined;
    }
    const media = window.matchMedia(DARK_MEDIA_QUERY);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
};

const getSystemDark = (): boolean => (canMatchMedia() ? window.matchMedia(DARK_MEDIA_QUERY).matches : false);

const getServerDark = (): boolean => false;

export const useColorModeResolution = (colorMode: ColorMode): ResolvedColorMode => {
    const systemDark = useSyncExternalStore(subscribeColorScheme, getSystemDark, getServerDark);
    return colorMode === ColorMode.System ? (systemDark ? ColorMode.Dark : ColorMode.Light) : colorMode;
};

const GlobalScrollbars = createGlobalStyle`
    * {
        scrollbar-width: thin;
        scrollbar-color: ${({ theme: token }) => token.colorFill} transparent;
    }
`;

/* antd draws root Menu focus rings outside the element box where Sider containers clip them. */
const GlobalFocusRings = createGlobalStyle`
    .ant-menu.ant-menu-root:focus-visible,
    .ant-menu.ant-menu-root :is(.ant-menu-item, .ant-menu-submenu-title):not(.ant-menu-item-disabled):focus-visible {
        outline-offset: -${({ theme: token }) => token.lineWidthFocus}px;
    }
`;

const DocumentSurface = ({ resolvedMode }: { resolvedMode: ResolvedColorMode }) => {
    const { token } = theme.useToken();

    useEffect(() => {
        if (typeof document === 'undefined') {
            return;
        }
        document.body.style.background = token.colorBgLayout;
        document.body.style.color = token.colorText;
        document.documentElement.style.colorScheme = resolvedMode === ColorMode.Dark ? 'dark' : 'light';
    }, [token.colorBgLayout, token.colorText, resolvedMode]);

    return null;
};

export const WorkplaceThemeProvider = ({
    children,
    colorMode = ColorMode.Light,
    tenantColors = null,
}: WorkplaceThemeProviderProps) => {
    const resolvedMode = useColorModeResolution(colorMode);
    const themeConfig = useMemo(() => buildAppTheme(tenantColors, resolvedMode), [tenantColors, resolvedMode]);

    return (
        <ConfigProvider
            theme={themeConfig}
            /* antd v6 defaults Tag to the borderless 'filled' variant; the design system uses outlined pills. */
            tag={{ variant: 'outlined' }}
            spin={{ indicator: <LoadingOutlined spin /> }}
        >
            <DocumentSurface resolvedMode={resolvedMode} />
            <GlobalScrollbars />
            <GlobalFocusRings />
            {/* antd App context lets App.useApp() message, notification, and modal inherit this ConfigProvider. */}
            <App style={{ height: '100%' }}>{children}</App>
        </ConfigProvider>
    );
};
