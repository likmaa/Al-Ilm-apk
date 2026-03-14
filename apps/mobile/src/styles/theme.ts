export const COLORS = {
    primary: '#C5A028', // Gold
    secondary: '#000B18', // Deep Night Blue
    background: '#000814', // Very Dark Blue (Screen background)
    surface: '#0A1128', // Surface/Card color
    text: {
        primary: '#FFFFFF',
        secondary: '#B0B0B0',
        gold: '#C5A028',
    },
    accent: '#F5F5F5', // White Marble accent
    error: '#FF4C4C',
    success: '#4CAF50',
};

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
};

export const BORDER_RADIUS = {
    sm: 4,
    md: 8,
    lg: 16,
    round: 999,
};

export const TYPOGRAPHY = {
    h1: {
        fontSize: 24,
        fontWeight: '700' as const,
        color: COLORS.text.primary,
    },
    h2: {
        fontSize: 20,
        fontWeight: '600' as const,
        color: COLORS.text.primary,
    },
    body: {
        fontSize: 16,
        color: COLORS.text.secondary,
    },
    caption: {
        fontSize: 12,
        color: COLORS.text.secondary,
    },
};
