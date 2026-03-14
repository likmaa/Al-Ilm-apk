import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Typography } from '../../components/atoms/Typography';
import { Button } from '../../components/atoms/Button';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { Check, X, Crown, Sparkles, Droplet, Clock } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export const PaywallScreen: React.FC = () => {
    const navigation = useNavigation();
    const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');

    const handleSubscribe = () => {
        // MOCK: Simulate RevenueCat purchase success
        alert(`Abonnement ${selectedPlan} activé (Simulation) ! Bienvenue dans Al-Ilm Premium.`);
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
                        <X color={COLORS.text.secondary} size={24} />
                    </TouchableOpacity>
                </View>

                <View style={styles.hero}>
                    <Crown color={COLORS.primary} size={64} style={styles.icon} />
                    <Typography variant="h1" bold align="center" style={styles.title}>
                        Al-Ilm Premium
                    </Typography>
                    <Typography variant="body" align="center" color={COLORS.text.secondary}>
                        Libérez tout le potentiel de vos créations coraniques.
                    </Typography>
                </View>

                <View style={styles.features}>
                    <FeatureItem icon={<Droplet color={COLORS.primary} size={20} />} text="Export Vidéo 4K Haute Qualité" />
                    <FeatureItem icon={<Sparkles color={COLORS.primary} size={20} />} text="Génération d'arrière-plans IA Illimitée" />
                    <FeatureItem icon={<Clock color={COLORS.primary} size={20} />} text="Timestamps et modèles exclusifs" />
                    <FeatureItem icon={<Check color={COLORS.primary} size={20} />} text="Pas de filigrane Al-Ilm" />
                </View>

                <View style={styles.plans}>
                    <TouchableOpacity
                        style={[styles.planCard, selectedPlan === 'monthly' && styles.selectedPlan]}
                        onPress={() => setSelectedPlan('monthly')}
                    >
                        <Typography variant="body" bold>Mensuel</Typography>
                        <Typography variant="h2" color={COLORS.primary} bold>4,99 €</Typography>
                        <Typography variant="caption" color={COLORS.text.secondary}>/mois</Typography>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.planCard, selectedPlan === 'yearly' && styles.selectedPlan]}
                        onPress={() => setSelectedPlan('yearly')}
                    >
                        <View style={styles.badge}><Typography variant="caption" bold style={{ fontSize: 10 }}>ÉCONOMISEZ 30%</Typography></View>
                        <Typography variant="body" bold>Annuel</Typography>
                        <Typography variant="h2" color={COLORS.primary} bold>39,99 €</Typography>
                        <Typography variant="caption" color={COLORS.text.secondary}>/an</Typography>
                    </TouchableOpacity>
                </View>

                <Button
                    label={`Continuer avec ${selectedPlan === 'yearly' ? 'Annuel' : 'Mensuel'}`}
                    onPress={handleSubscribe}
                    style={styles.subscribeButton}
                />
                <Typography variant="caption" align="center" color={COLORS.text.secondary} style={styles.terms}>
                    En continuant, vous acceptez nos CGV et notre politique de confidentialité.
                </Typography>

            </ScrollView>
        </SafeAreaView>
    );
};

const FeatureItem = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <View style={styles.featureItem}>
        {icon}
        <Typography variant="body" style={styles.featureText}>{text}</Typography>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scroll: {
        padding: SPACING.lg,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    closeButton: {
        padding: SPACING.sm,
    },
    hero: {
        alignItems: 'center',
        marginVertical: SPACING.xl,
    },
    icon: {
        marginBottom: SPACING.md,
    },
    title: {
        marginBottom: SPACING.sm,
    },
    features: {
        backgroundColor: COLORS.surface,
        padding: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        marginBottom: SPACING.xl,
        gap: SPACING.md,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.md,
    },
    featureText: {
        flex: 1,
    },
    plans: {
        flexDirection: 'row',
        gap: SPACING.md,
        marginBottom: SPACING.xl,
    },
    planCard: {
        flex: 1,
        backgroundColor: COLORS.surface,
        padding: SPACING.lg,
        borderRadius: BORDER_RADIUS.lg,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        position: 'relative',
    },
    selectedPlan: {
        borderColor: COLORS.primary,
    },
    badge: {
        position: 'absolute',
        top: -10,
        backgroundColor: COLORS.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },
    subscribeButton: {
        marginBottom: SPACING.md,
    },
    terms: {
        fontSize: 10,
    }
});
