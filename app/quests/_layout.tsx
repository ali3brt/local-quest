import { Stack } from 'expo-router';
import { colors } from '@/components/Themed';
export default function QLayout(){ return <Stack screenOptions={{ headerStyle: { backgroundColor: colors.bg }, headerTintColor: 'white' }} /> }
