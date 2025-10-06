import React from 'react';
import { Screen, H1, Card, Text, Muted } from '@/components/Themed';
import { Button, View } from 'react-native';
import { useProgress } from '@/lib/useProgress';

export default function Profile(){
  const { progress, reset } = useProgress();

  return (
    <Screen>
      <H1>Your Progress</H1>
      <Card style={{ marginVertical: 12 }}>
        <Text style={{ fontWeight: '700' }}>Completed Quests</Text>
        <Muted>{progress.completedQuestIds.length} total</Muted>
        {progress.completedQuestIds.length === 0 ? <Muted style={{ marginTop: 6 }}>No quests yet. Head to the map!</Muted> : null}
      </Card>

      <Card style={{ marginVertical: 12 }}>
        <Text style={{ fontWeight: '700' }}>Badges</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {progress.badges.map(b => (
            <View key={b} style={{ backgroundColor: '#2a2f36', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 12 }}>
              <Text>🏅 {b}</Text>
            </View>
          ))}
          {progress.badges.length === 0 ? <Muted>No badges yet.</Muted> : null}
        </View>
      </Card>

      <Button title="Reset Progress" color="#ff4d4f" onPress={reset} />
    </Screen>
  );
}
