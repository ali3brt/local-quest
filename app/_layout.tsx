import { Tabs } from 'expo-router';
import { ProgressProvider } from '@/lib/useProgress';
import { colors } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';

export default function RootLayout(){
  return (
    <ProgressProvider>
      <Tabs screenOptions={{ tabBarActiveTintColor: colors.accent, headerTintColor: 'white', headerStyle: { backgroundColor: colors.bg }, tabBarStyle: { backgroundColor: '#18181c' } }}>
        <Tabs.Screen name="index" options={{ title: 'Map', tabBarIcon: ({color,size}) => <Ionicons name="map-outline" color={color} size={size} /> }} />
        <Tabs.Screen name="quests" options={{ title: 'Quests', tabBarIcon: ({color,size}) => <Ionicons name="list-outline" color={color} size={size} /> }} />
        <Tabs.Screen name="camera" options={{ title: 'Clue Cam', tabBarIcon: ({color,size}) => <Ionicons name="camera-outline" color={color} size={size} /> }} />
        <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({color,size}) => <Ionicons name="person-outline" color={color} size={size} /> }} />
      </Tabs>
    </ProgressProvider>
  );
}
