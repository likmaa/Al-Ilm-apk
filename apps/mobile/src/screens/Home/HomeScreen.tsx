import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { Typography } from '../../components/atoms/Typography';
import { COLORS } from '../../styles/theme';

export const HomeScreen: React.FC = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Typography variant="h1" bold>Accueil</Typography>
                <Typography variant="body" color={COLORS.text.secondary} style={{ marginTop: 10 }}>
                    Vos créations récentes apparaîtront ici.
                </Typography>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: 20,
    }
});
