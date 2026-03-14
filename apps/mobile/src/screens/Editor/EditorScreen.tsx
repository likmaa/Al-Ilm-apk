import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, TouchableOpacity, Dimensions, Image } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { Typography } from '../../components/atoms/Typography';
import { Button } from '../../components/atoms/Button';
import { ChevronLeft, Share2, Play, Pause, Type, Image as ImageIcon, Music, Layers, Sparkles } from 'lucide-react-native';

import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { SyncEngine, SyncTimestamp } from '../../hooks/SyncEngine';
import { KineticText } from '../../components/atoms/KineticText';
import { TemplateCarousel, Template } from '../../components/organisms/TemplateCarousel';
import { VideoExportService } from '../../services/VideoExportService';
import * as FileSystem from 'expo-file-system';
import { AIGeneratorModal } from '../../components/molecules/AIGeneratorModal';

const { width } = Dimensions.get('window');
const PREVIEW_ASPECT_RATIO = 9 / 16;
const PREVIEW_WIDTH = width - SPACING.lg * 2;
const PREVIEW_HEIGHT = PREVIEW_WIDTH / PREVIEW_ASPECT_RATIO;

// Mock data for Al-Fatiha
const MOCK_AYAH_IDS = ['1:1', '1:2', '1:3', '1:4', '1:5', '1:6', '1:7'];
const MOCK_AUDIO_URL = 'https://server8.mp3quran.net/afs/001.mp3';

export const EditorScreen: React.FC = () => {
    const { isPlaying, position, duration, loadAudio, playPause } = useAudioPlayer();
    const [syncEngine] = useState(new SyncEngine(MOCK_AYAH_IDS));
    const [recordedTimestamps, setRecordedTimestamps] = useState<SyncTimestamp[]>([]);
    const [currentSyncingIndex, setCurrentSyncingIndex] = useState(0);

    const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
    const [isAIModalVisible, setIsAIModalVisible] = useState(false);

    const handleAIGenerate = (imageUrl: string, prompt: string) => {
        const newTemplate: Template = {
            id: `ai-${Date.now()}`,
            name: prompt.substring(0, 15) + '...',
            thumbnail: imageUrl,
            type: 'image'
        };
        setSelectedTemplate(newTemplate);
    };

    const handleExport = async () => {
        if (!selectedTemplate || recordedTimestamps.length === 0) {
            alert("Veuillez choisir un thème et synchroniser au moins un verset.");
            return;
        }

        const outputPath = `${(FileSystem as any).documentDirectory}export_ilm.mp4`;
        const success = await VideoExportService.exportVideo(
            MOCK_AUDIO_URL,
            selectedTemplate.thumbnail,
            recordedTimestamps,
            outputPath
        );

        if (success) {
            alert(`Vidéo exportée avec succès : ${outputPath}`);
        } else {
            alert("L'export a échoué.");
        }
    };

    useEffect(() => {
        loadAudio(MOCK_AUDIO_URL);
    }, []);

    const handleSyncTap = () => {
        if (!isPlaying) return;
        const timestamp = syncEngine.recordTap(position);
        if (timestamp) {
            setRecordedTimestamps([...syncEngine.getTimestamps()]);
            setCurrentSyncingIndex(recordedTimestamps.length + 1);
        }
    };

    const progress = duration > 0 ? (position / duration) * 100 : 0;

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.iconButton}>
                    <ChevronLeft color={COLORS.text.primary} size={24} />
                </TouchableOpacity>
                <Typography variant="h2" bold>Al-Ilm Studio</Typography>
                <TouchableOpacity style={styles.iconButton}>
                    <Share2 color={COLORS.text.primary} size={24} />
                </TouchableOpacity>
            </View>

            {/* Video Preview (9:16) */}
            <View style={styles.previewContainer}>
                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.preview}
                    onPress={handleSyncTap}
                >
                    {/* Background Layer */}
                    {selectedTemplate?.thumbnail && (
                        <Image
                            source={{ uri: selectedTemplate.thumbnail }}
                            style={StyleSheet.absoluteFill}
                            blurRadius={2}
                        />
                    )}
                    <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.4)' }]} />

                    {/* Kinetic Typography Layer */}
                    <View style={styles.overlay}>
                        {isPlaying && currentSyncingIndex < MOCK_AYAH_IDS.length ? (
                            <KineticText
                                text={`Verset ${currentSyncingIndex + 1}`}
                                isActive={true}
                            />
                        ) : (
                            <Typography variant="h1" align="center" style={styles.kineticTextPlaceholder}>
                                {recordedTimestamps.length === 0
                                    ? "Prêt à synchroniser"
                                    : "Synchronisation arrêtée"}
                            </Typography>
                        )}

                        <Typography variant="caption" color={COLORS.text.secondary} style={{ marginTop: 20 }}>
                            {recordedTimestamps.length} versets synchronisés
                        </Typography>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Toolbar / Controls */}
            <View style={styles.footer}>
                {/* Template Library */}
                <TemplateCarousel
                    onSelect={(t) => setSelectedTemplate(t)}
                    selectedId={selectedTemplate?.id}
                />

                {/* Timeline / Progress Placeholder */}
                <View style={styles.timeline}>
                    <View style={styles.progressTrack}>
                        <View style={[styles.progressBar, { width: `${progress}%` }]} />
                    </View>
                    <View style={styles.timeInfo}>
                        <Typography variant="caption">
                            {Math.floor(position / 1000 / 60)}:{(Math.floor(position / 1000 % 60)).toString().padStart(2, '0')}
                        </Typography>
                        <Typography variant="caption">
                            {Math.floor(duration / 1000 / 60)}:{(Math.floor(duration / 1000 % 60)).toString().padStart(2, '0')}
                        </Typography>
                    </View>
                </View>

                {/* Action Bar */}
                <View style={styles.actionBar}>
                    <TouchableOpacity style={styles.toolItem} onPress={() => setIsAIModalVisible(true)}>
                        <Sparkles color={COLORS.primary} size={24} />
                        <Typography variant="caption" style={[styles.toolLabel, { color: COLORS.primary }]}>IA Magique</Typography>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.toolItem} onPress={() => {
                        syncEngine.reset();
                        setRecordedTimestamps([]);
                        setCurrentSyncingIndex(0);
                    }}>
                        <ImageIcon color={COLORS.text.secondary} size={24} />
                        <Typography variant="caption" style={styles.toolLabel}>Reset Sync</Typography>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.playButton}
                        onPress={playPause}
                    >
                        {isPlaying ? (
                            <Pause color={COLORS.secondary} size={32} fill={COLORS.secondary} />
                        ) : (
                            <Play color={COLORS.secondary} size={32} fill={COLORS.secondary} />
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.toolItem}>
                        <Music color={COLORS.text.secondary} size={24} />
                        <Typography variant="caption" style={styles.toolLabel}>Audio</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.toolItem}>
                        <Layers color={COLORS.text.secondary} size={24} />
                        <Typography variant="caption" style={styles.toolLabel}>Layers</Typography>
                    </TouchableOpacity>
                </View>

                <Button
                    label="Exporter HD"
                    onPress={handleExport}
                    style={styles.exportButton}
                />
            </View>

            <AIGeneratorModal
                visible={isAIModalVisible}
                onClose={() => setIsAIModalVisible(false)}
                onGenerate={handleAIGenerate}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    iconButton: {
        padding: SPACING.sm,
    },
    previewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.lg,
    },
    preview: {
        width: PREVIEW_WIDTH,
        height: PREVIEW_HEIGHT,
        backgroundColor: COLORS.surface,
        borderRadius: BORDER_RADIUS.lg,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(197, 160, 40, 0.3)',
        elevation: 10,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.xl,
    },
    kineticTextPlaceholder: {
        color: COLORS.text.gold,
        fontSize: 28,
        textShadowColor: 'rgba(197, 160, 40, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    footer: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: SPACING.lg,
        paddingBottom: SPACING.xl,
        gap: SPACING.lg,
    },
    timeline: {
        gap: SPACING.xs,
    },
    progressTrack: {
        height: 4,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 2,
    },
    progressBar: {
        height: '100%',
        backgroundColor: COLORS.primary,
        borderRadius: 2,
    },
    timeInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    toolItem: {
        alignItems: 'center',
        gap: 4,
    },
    toolLabel: {
        fontSize: 10,
        opacity: 0.7,
    },
    playButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    exportButton: {
        marginTop: SPACING.sm,
    },
});
