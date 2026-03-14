import React, { useState } from 'react';
import {
    Modal,
    View,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback
} from 'react-native';
import { Typography } from '../atoms/Typography';
import { Button } from '../atoms/Button';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/theme';
import { Heart, X } from 'lucide-react-native';

interface DonationModalProps {
    visible: boolean;
    onClose: () => void;
}

const AMOUNTS = [5, 10, 20, 50];

export const DonationModal: React.FC<DonationModalProps> = ({ visible, onClose }) => {
    const [selectedAmount, setSelectedAmount] = useState<number>(10);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleDonate = () => {
        setIsProcessing(true);
        // MOCK: Simulate payment processing (e.g., Stripe or in-app)
        setTimeout(() => {
            setIsProcessing(false);
            alert(`Jazakallah Khayr pour votre don de ${selectedAmount}€ ! Qu'Allah le compte comme une Sadaqah Jariyah.`);
            onClose();
        }, 1500);
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.content}>
                            <View style={styles.header}>
                                <View style={styles.titleContainer}>
                                    <Heart color="#EF4444" size={24} fill="#EF4444" />
                                    <Typography variant="h2" style={styles.title}>Sadaqah Jariyah</Typography>
                                </View>
                                <TouchableOpacity onPress={onClose} disabled={isProcessing}>
                                    <X color={COLORS.text.primary} size={24} />
                                </TouchableOpacity>
                            </View>

                            <Typography variant="body" color={COLORS.text.secondary} style={styles.description}>
                                Soutenez le développement d'Al-Ilm et participez à la diffusion du Coran à travers le monde. Chaque vidéo créée grâce à votre don est une aumône continue (Sadaqah Jariyah).
                            </Typography>

                            <View style={styles.amountsGrid}>
                                {AMOUNTS.map((amount) => (
                                    <TouchableOpacity
                                        key={amount}
                                        style={[
                                            styles.amountCard,
                                            selectedAmount === amount && styles.selectedAmountCard
                                        ]}
                                        onPress={() => setSelectedAmount(amount)}
                                    >
                                        <Typography
                                            variant="h2"
                                            bold
                                            color={selectedAmount === amount ? COLORS.primary : COLORS.text.primary}
                                        >
                                            {amount}€
                                        </Typography>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Button
                                label={isProcessing ? "Traitement..." : `Faire un don de ${selectedAmount}€`}
                                onPress={handleDonate}
                                disabled={isProcessing}
                                style={styles.donateButton}
                            />

                            <Typography variant="caption" align="center" color={COLORS.text.secondary} style={styles.secureText}>
                                Paiement sécurisé. Aucun abonnement caché.
                            </Typography>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'flex-end',
    },
    content: {
        backgroundColor: COLORS.background,
        borderTopLeftRadius: 32, // BORDER_RADIUS.xl
        borderTopRightRadius: 32,
        padding: SPACING.lg,
        paddingBottom: 40, // SPACING.xxl
        minHeight: '50%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.lg,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    title: {
        fontSize: 22,
    },
    description: {
        marginBottom: SPACING.xl,
        lineHeight: 22,
    },
    amountsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.md,
        marginBottom: SPACING.xl,
    },
    amountCard: {
        width: '47%',
        backgroundColor: COLORS.surface,
        padding: SPACING.md,
        borderRadius: BORDER_RADIUS.lg,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedAmountCard: {
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(197, 160, 40, 0.1)',
    },
    donateButton: {
        marginBottom: SPACING.md,
    },
    secureText: {
        fontSize: 10,
        opacity: 0.7,
    }
});
