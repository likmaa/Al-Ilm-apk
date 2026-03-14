import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { TYPOGRAPHY, COLORS } from '../../styles/theme';

interface TypographyProps extends TextProps {
    variant?: 'h1' | 'h2' | 'body' | 'caption';
    color?: string;
    align?: 'left' | 'center' | 'right';
    bold?: boolean;
}

export const Typography: React.FC<TypographyProps> = ({
    variant = 'body',
    color,
    align = 'left',
    bold,
    style,
    children,
    ...props
}) => {
    const variantStyle = TYPOGRAPHY[variant];

    return (
        <Text
            style={[
                variantStyle,
                color ? { color } : {},
                align ? { textAlign: align } : {},
                bold ? { fontWeight: '700' } : {},
                style,
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};
