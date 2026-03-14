import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Typography } from '../../components/atoms/Typography';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { Crown, Settings, Heart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { DonationModal } from '../../components/organisms/DonationModal';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

export const ProfileScreen: React.FC = () => {
    const navigation = useNavigation<ProfileScreenNavigationProp>();
    const [isDonationModalVisible, setIsDonationModalVisible] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Typography variant="h1" bold>Mon Profil</Typography>

                <View style={styles.statsCard}>
                    <View style={styles.stat}>
                        <Typography variant="h2" bold color={COLORS.primary}>12</Typography>
                        <Typography variant="caption" color={COLORS.text.secondary}>Vidéos</Typography>
                    </View>
                    <View style={styles.stat}>
                        <Typography variant="h2" bold color={COLORS.primary}>45</Typography>
                        <Typography variant="caption" color={COLORS.text.secondary}>IA Générées</Typography>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => navigation.navigate('Paywall')}
                >
                    <Crown color={COLORS.primary} size={24} />
                    <Typography variant="body" style={styles.menuText}>Al-Ilm Premium</Typography>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => setIsDonationModalVisible(true)}
                >
                    <Heart color="#EF4444" size={24} />
                    <Typography variant="body" style={styles.menuText}>Soutenir le Projet (Sadaqah)</Typography>
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Settings color={COLORS.text.primary} size={24} />
                    <Typography variant="body" style={styles.menuText}>Paramètres</Typography>
                </TouchableOpacity>

            </View>

            <DonationModal
                visible={isDonationModalVisible}
                onClose={() => setIsDonationModalVisible(false)}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: SPACING.lg,
    },
    statsCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        padding: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        marginTop: SPACING.md,
        marginBottom: SPACING.xl,
        justifyContent: 'space-around',
    },
    stat: {
        alignItems: 'center',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    menuText: {
        marginLeft: SPACING.md,
    }
});
