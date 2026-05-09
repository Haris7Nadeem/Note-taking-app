
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './src/screens/HomeScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';

// Stack Navigator create karo — screens ek ke baad ek stack mein push hoti hain
const Stack = createStackNavigator();

export default function App() {
  return (
    // NavigationContainer — ye poori app ko navigation context deta hai
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0f3460' },  // Header ka background
          headerTintColor: '#ffffff',                    // Back button aur title color
          headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
          cardStyle: { backgroundColor: '#0f0f1a' },    // Screen background
        }}
      >
        {/* Pehli screen — Home */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: '📝 Note App', headerLeft: () => null }} // Back button hide
        />

        {/* Doosri screen — Note Detail (create / edit) */}
        <Stack.Screen
          name="NoteDetail"
          component={NoteDetailScreen}
          options={{ title: 'Note' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
