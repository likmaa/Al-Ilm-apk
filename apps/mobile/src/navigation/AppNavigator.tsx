import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Home, PlusSquare, User } from 'lucide-react-native';

import { HomeScreen } from '../screens/Home/HomeScreen';
import { EditorScreen } from '../screens/Editor/EditorScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';
import { PaywallScreen } from '../screens/Monetization/PaywallScreen';
import { COLORS } from '../styles/theme';

export type RootStackParamList = {
    MainTabs: undefined;
    Paywall: undefined;
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: COLORS.surface,
                    borderTopColor: 'rgba(255,255,255,0.05)',
                },
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.text.secondary,
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Accueil',
                    tabBarIcon: ({ color, size }) => <Home color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Studio"
                component={EditorScreen}
                options={{
                    tabBarLabel: 'Créer',
                    tabBarIcon: ({ color, size }) => <PlusSquare color={color} size={size} />
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profil',
                    tabBarIcon: ({ color, size }) => <User color={color} size={size} />
                }}
            />
        </Tab.Navigator>
    );
};

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, presentation: 'modal' }}>
                <Stack.Screen name="MainTabs" component={TabNavigator} />
                <Stack.Screen name="Paywall" component={PaywallScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
