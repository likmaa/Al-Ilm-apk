import React, { useState } from 'react';
import {
    Modal,
    View,
    StyleSheet,
    TextInput,
    ActivityIndicator,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard
} from 'react-native';
import { Typography } from '../atoms/Typography';
import { Button } from '../atoms/Button';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { X, Sparkles } from 'lucide-react-native';

interface AIGeneratorModalProps {
    visible: boolean;
    onClose: () => void;
    onGenerate: (imageUrl: string, prompt: string) => void;
}

export const AIGeneratorModal: React.FC<AIGeneratorModalProps> = ({
    visible,
    onClose,
    onGenerate
}) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!prompt.trim()) {
            setError('Veuillez entrer une description.');
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // In a real device/emulator, 127.0.0.1 might need to be your local IP (e.g., 192.168.x.x)
            // Since turbo repo dev logs show: 192.168.1.72:3000, we prefer using that or a generic localhost
            // For iOS Simulator: 127.0.0.1 or localhost works. For Android: 10.0.2.2
            // Using generic localhost for now, change to local IP if testing on physical device

            const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:3000/api/ai/generate' : 'http://localhost:3000/api/ai/generate';

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erreur lors de la génération');
            }

            onGenerate(data.imageUrl, prompt);
            setPrompt('');
            onClose();
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Une erreur est survenue.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={styles.overlay}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        style={styles.keyboardView}
                    >
                        <View style={styles.content}>
                            <View style={styles.header}>
                                <View style={styles.titleContainer}>
                                    <Sparkles color={COLORS.primary} size={20} />
                                    <Typography variant="h2" style={styles.title}>Génération IA</Typography>
                                </View>
                                <TouchableOpacity onPress={onClose} disabled={isLoading}>
                                    <X color={COLORS.text.primary} size={24} />
                                </TouchableOpacity>
                            </View>

                            <Typography variant="body" color={COLORS.text.secondary} style={styles.description}>
                                Décrivez l'arrière-plan que vous souhaitez créer. Par exemple : "Une mosquée sous un ciel étoilé".
                            </Typography>

                            <TextInput
                                style={styles.input}
                                placeholder="Votre prompt..."
                                placeholderTextColor={COLORS.text.secondary}
                                value={prompt}
                                onChangeText={(text) => {
                                    setPrompt(text);
                                    if (error) setError(null);
                                }}
                                multiline
                                numberOfLines={4}
                                editable={!isLoading}
                                textAlignVertical="top"
                            />

                            {error && (
                                <Typography variant="caption" color="red" style={styles.errorText}>
                                    {error}
                                </Typography>
                            )}

                            <View style={styles.footer}>
                                <Button
                                    label={isLoading ? "Génération en cours..." : "Générer (Magique ✨)"}
                                    onPress={handleGenerate}
                                    disabled={isLoading}
                                    style={styles.generateButton}
                                />
                                {isLoading && (
                                    <ActivityIndicator size="small" color={COLORS.primary} style={styles.loader} />
                                )}
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        padding: SPACING.lg,
    },
    keyboardView: {
        width: '100%',
    },
    content: {
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    title: {
        fontSize: 20,
    },
    description: {
        marginBottom: SPACING.md,
    },
    input: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.md,
        color: COLORS.text.primary,
        fontFamily: 'Inter_400Regular',
        fontSize: 14,
        minHeight: 100,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        marginBottom: SPACING.md,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    generateButton: {
        flex: 1,
    },
    loader: {
        position: 'absolute',
        right: SPACING.lg,
    },
    errorText: {
        marginBottom: SPACING.md,
    }
});
