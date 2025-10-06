import React, { useMemo } from 'react';
import { Screen, H1, Card, Text, Muted } from '@/components/Themed';
import { FlatList, Button, View } from 'react-native';
import { useRouter } from 'expo-router';
import { QUESTS } from '@/lib/quests';
import { useProgress } from '@/lib/useProgress';

export default function QuestsList(){
  const router = useRouter();
  const { progress } = useProgress();

  // Simple deterministic daily quest based on date
  const todayKey = new Date().toISOString().slice(0,10);
  const dailyIndex = (todayKey.split('-').join('').split('').map(x=>parseInt(x)).reduce((a,b)=>a+b,0)) % QUESTS.length;
  const daily = QUESTS[dailyIndex];

  return (
    <Screen>
      <H1>Quests</H1>
      <Card style={{ marginVertical: 12 }}>
        <Text style={{ fontWeight: '700' }}>Daily Challenge</Text>
        <Muted>{daily.title}</Muted>
        <Button title="Open" onPress={() => router.push(`/quests/${daily.id}`)} />
      </Card>
      <FlatList
        data={QUESTS}
        keyExtractor={q=>q.id}
        renderItem={({item}) => (
          <Card style={{ marginBottom: 12 }}>
            <Text style={{ fontWeight: '700' }}>{item.title}</Text>
            <Muted>{item.description}</Muted>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
              <Button title="View" onPress={() => router.push(`/quests/${item.id}`)} />
              {progress.completedQuestIds.includes(item.id) ? <Muted>✅ Completed</Muted> : null}
            </View>
          </Card>
        )}
      />
    </Screen>
  );
}
