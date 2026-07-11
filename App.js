import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './src/screens/HomeScreen';
import StationsScreen from './src/screens/StationsScreen';
import FareScreen from './src/screens/FareScreen';
import RouteFinderScreen from './src/screens/RouteFinderScreen';
import NearbyStationsScreen from './src/screens/NearbyStationsScreen';
import TrainTimingsScreen from './src/screens/TrainTimingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#0066CC',
          tabBarInactiveTintColor: '#999',
          headerStyle: { backgroundColor: '#0066CC' },
          headerTintColor: '#fff',
        }}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: '🏠 Home' }} />
        <Tab.Screen name="Stations" component={StationsScreen} options={{ tabBarLabel: '🔍 Stations' }} />
        <Tab.Screen name="Fare" component={FareScreen} options={{ tabBarLabel: '💰 Fare' }} />
        <Tab.Screen name="Routes" component={RouteFinderScreen} options={{ tabBarLabel: '🗺️ Routes' }} />
        <Tab.Screen name="Nearby" component={NearbyStationsScreen} options={{ tabBarLabel: '📍 Nearby' }} />
        <Tab.Screen name="Timings" component={TrainTimingsScreen} options={{ tabBarLabel: '🕐 Timings' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
