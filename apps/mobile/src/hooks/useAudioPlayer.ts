import { useState, useEffect } from 'react';
import { Audio } from 'expo-av';

export const useAudioPlayer = () => {
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [position, setPosition] = useState(0);
    const [duration, setDuration] = useState(0);

    async function loadAudio(url: string) {
        if (sound) {
            await sound.unloadAsync();
        }
        const { sound: newSound } = await Audio.Sound.createAsync(
            { uri: url },
            { shouldPlay: false }
        );
        setSound(newSound);

        newSound.setOnPlaybackStatusUpdate((status) => {
            if (status.isLoaded) {
                setIsPlaying(status.isPlaying);
                setPosition(status.positionMillis);
                setDuration(status.durationMillis || 0);
            }
        });
    }

    async function playPause() {
        if (!sound) return;
        if (isPlaying) {
            await sound.pauseAsync();
        } else {
            await sound.playAsync();
        }
    }

    useEffect(() => {
        return sound
            ? () => {
                sound.unloadAsync();
            }
            : undefined;
    }, [sound]);

    return {
        isPlaying,
        position,
        duration,
        loadAudio,
        playPause,
    };
};
