import React from 'react';
import {
    TouchableOpacity,
    TouchableOpacityProps,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { Typography } from './Typography';

interface ButtonProps extends TouchableOpacityProps {
    label: string;
    variant?: 'primary' | 'secondary' | 'outline';
    loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    label,
    variant = 'primary',
    loading,
    style,
    disabled,
    ...props
}) => {
    const getButtonStyle = () => {
        switch (variant) {
            case 'secondary':
                return styles.secondary;
            case 'outline':
                return styles.outline;
            default:
                return styles.primary;
        }
    };

    const getTextStyle = () => {
        if (variant === 'outline') return COLORS.primary;
        return COLORS.text.primary;
    };

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            disabled={disabled || loading}
            style={[styles.base, getButtonStyle(), disabled && styles.disabled, style]}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={getTextStyle()} />
            ) : (
                <Typography
                    variant="body"
                    bold
                    color={getTextStyle()}
                    style={styles.label}
                >
                    {label}
                </Typography>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    base: {
        height: 50,
        borderRadius: BORDER_RADIUS.md,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.lg,
        flexDirection: 'row',
    },
    primary: {
        backgroundColor: COLORS.primary,
    },
    secondary: {
        backgroundColor: COLORS.surface,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    label: {
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    disabled: {
        opacity: 0.5,
    },
});
