import React, { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import { Screen, H1, Card, Text, Muted, colors } from '@/components/Themed';
import { QUESTS } from '@/lib/quests';
import { Button, Alert, View } from 'react-native';
import * as Location from 'expo-location';
import { haversineMeters } from '@/lib/geo';
import { useProgress } from '@/lib/useProgress';

export default function QuestDetail(){
  const { id } = useLocalSearchParams<{id:string}>();
  const quest = QUESTS.find(q=>q.id===id) || QUESTS[0];
  const [coords, setCoords] = useState<{lat:number; lng:number} | null>(null);
  const { progress, markCompleted } = useProgress();

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;
      const pos = await Location.getCurrentPositionAsync({});
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    })();
  }, []);

  function checkIn(){
    if (!coords) { Alert.alert('Location unavailable'); return; }
    const d = haversineMeters(coords.lat, coords.lng, quest.lat, quest.lng);
    if (d <= quest.radius) {
      markCompleted(quest.id, quest.badge);
      Alert.alert('Quest complete! 🎉', 'Great job, explorer.');
    } else {
      Alert.alert('Too far', `You are ${Math.round(d)}m away. Enter the circle to check in.`);
    }
  }

  const isCompleted = progress.completedQuestIds.includes(quest.id);

  return (
    <Screen>
      <H1>{quest.title}</H1>
      <Card style={{ marginVertical: 12 }}>
        <Text style={{ marginBottom: 6 }}>{quest.description}</Text>
        <Muted>Check-in radius: {quest.radius} m</Muted>
        <Muted>Clue: {quest.clue}</Muted>
      </Card>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button title="Open Clue Cam" onPress={() => window.location.assign('/camera')} />
        <Button title={isCompleted ? 'Completed ✅' : 'Check In'} onPress={checkIn} />
      </View>
    </Screen>
  );
}
