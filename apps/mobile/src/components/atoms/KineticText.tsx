import React from 'react';
import { useWindowDimensions } from 'react-native';
import { Canvas, Text, useFont, vec, LinearGradient } from '@shopify/react-native-skia';
import { useDerivedValue, withTiming, useSharedValue, withRepeat, withSequence } from 'react-native-reanimated';
import { COLORS } from '../../styles/theme';

interface KineticTextProps {
    text: string;
    isActive: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({ text, isActive }) => {
    const { width } = useWindowDimensions();
    // We use a system font for now, in a real app we'd load Amiri or similar
    const fontSize = 32;
    const font = useFont(null, fontSize);

    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.9);

    React.useEffect(() => {
        if (isActive) {
            opacity.value = withTiming(1, { duration: 500 });
            scale.value = withSequence(
                withTiming(1.1, { duration: 300 }),
                withTiming(1, { duration: 200 })
            );
        } else {
            opacity.value = withTiming(0, { duration: 300 });
        }
    }, [isActive]);

    if (!font) return null;

    return (
        <Canvas style={{ flex: 1 }}>
            <Text
                x={width / 4}
                y={100}
                text={text}
                font={font}
                opacity={opacity}
            >
                <LinearGradient
                    start={vec(0, 0)}
                    end={vec(0, 400)}
                    colors={[COLORS.text.gold, '#FFFFFF', COLORS.text.gold]}
                />
            </Text>
        </Canvas>
    );
};
