import React from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar } from 'react-native';
import { COLORS, SPACING } from './src/styles/theme';
import { Typography } from './src/components/atoms/Typography';
import { Button } from './src/components/atoms/Button';
import { Play } from 'lucide-react-native';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <AppNavigator />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    marginBottom: SPACING.xs,
    letterSpacing: 2,
  },
  subtitle: {
    marginBottom: SPACING.xl,
    opacity: 0.8,
  },
  preview: {
    width: '100%',
    aspectRatio: 9 / 16,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(197, 160, 40, 0.2)',
    marginBottom: SPACING.xl,
  },
  actions: {
    width: '100%',
    gap: SPACING.md,
  },
  button: {
    width: '100%',
  },
});
