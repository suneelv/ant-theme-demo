import { useColorModeResolution } from './WorkplaceThemeProvider';
import { useThemeSettings } from './useThemeSettings';

export const useResolvedColorMode = () => useColorModeResolution(useThemeSettings().colorMode);
