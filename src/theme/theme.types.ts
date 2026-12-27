export const ColorMode = {
    Light: 'light',
    Dark: 'dark',
    System: 'system',
} as const;

export type ColorMode = (typeof ColorMode)[keyof typeof ColorMode];

export const isColorMode = (value: unknown): value is ColorMode =>
    typeof value === 'string' && Object.values<string>(ColorMode).includes(value);

export type ResolvedColorMode = typeof ColorMode.Light | typeof ColorMode.Dark;

export type ColorSchema = {
    primary: string;
    primaryFont: string;
    primaryBackground: string;
    secondaryFont: string;
    secondaryBackground: string;
};
