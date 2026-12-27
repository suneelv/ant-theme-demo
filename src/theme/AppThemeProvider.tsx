import type { ReactNode } from 'react';
import { WorkplaceThemeProvider } from './WorkplaceThemeProvider';
import { useThemeSettings } from './useThemeSettings';

interface Props {
    children: ReactNode;
}

export const AppThemeProvider = ({ children }: Props) => {
    const { colorMode, useTenant, tenantColors } = useThemeSettings();

    return (
        <WorkplaceThemeProvider colorMode={colorMode} tenantColors={useTenant ? tenantColors : null}>
            {children}
        </WorkplaceThemeProvider>
    );
};
