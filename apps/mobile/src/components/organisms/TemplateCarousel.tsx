import React from 'react';
import { ScrollView, TouchableOpacity, Image, StyleSheet, View } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { Typography } from '../atoms/Typography';

export interface Template {
    id: string;
    name: string;
    thumbnail: string;
    type: 'image' | 'video';
}

const MOCK_TEMPLATES: Template[] = [
    { id: '1', name: 'Nuit Étoilée', thumbnail: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986', type: 'image' },
    { id: '2', name: 'Aube Sereine', thumbnail: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8', type: 'image' },
    { id: '3', name: 'Architecture Islamique', thumbnail: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb', type: 'image' },
    { id: '4', name: 'Dunes Dorées', thumbnail: 'https://images.unsplash.com/photo-1509316785289-025f5d846b35', type: 'image' },
];

interface TemplateCarouselProps {
    onSelect: (template: Template) => void;
    selectedId?: string;
}

export const TemplateCarousel: React.FC<TemplateCarouselProps> = ({ onSelect, selectedId }) => {
    return (
        <View style={styles.container}>
            <Typography variant="caption" bold style={styles.title}>CHOISIR UN THÈME</Typography>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {MOCK_TEMPLATES.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={[
                            styles.card,
                            selectedId === item.id && styles.selectedCard
                        ]}
                        onPress={() => onSelect(item)}
                    >
                        <Image source={{ uri: item.thumbnail }} style={styles.image} />
                        <Typography variant="caption" style={styles.label}>{item.name}</Typography>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: SPACING.md,
    },
    title: {
        marginBottom: SPACING.sm,
        color: COLORS.text.gold,
        letterSpacing: 1,
    },
    scroll: {
        gap: SPACING.md,
    },
    card: {
        width: 100,
        height: 140,
        borderRadius: BORDER_RADIUS.md,
        backgroundColor: COLORS.surface,
        padding: 4,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    selectedCard: {
        borderColor: COLORS.primary,
    },
    image: {
        width: '100%',
        height: 100,
        borderRadius: BORDER_RADIUS.sm,
    },
    label: {
        marginTop: 4,
        fontSize: 10,
        textAlign: 'center',
        color: COLORS.text.primary,
    },
});
