import React, { useEffect, useState, useMemo } from 'react';
import { ActivityIndicator, View, Button } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import { Screen, H1, Card, Text, Muted, colors } from '@/components/Themed';
import { QUESTS } from '@/lib/quests';
import { haversineMeters } from '@/lib/geo';
import { useRouter } from 'expo-router';

export default function MapScreen(){
  const [locPerm, setLocPerm] = useState<'granted'|'denied'|'undetermined'>('undetermined');
  const [coords, setCoords] = useState<{latitude:number; longitude:number} | null>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocPerm(status === 'granted' ? 'granted' : 'denied');
      if (status === 'granted') {
        const current = await Location.getCurrentPositionAsync({});
        setCoords({ latitude: current.coords.latitude, longitude: current.coords.longitude });
      }
    })();
  }, []);

  const region = useMemo(() => coords ? ({
    latitude: coords.latitude, longitude: coords.longitude, latitudeDelta: 0.05, longitudeDelta: 0.05
  }) : { latitude: QUESTS[0].lat, longitude: QUESTS[0].lng, latitudeDelta: 0.08, longitudeDelta: 0.08 }, [coords]);

  if (locPerm === 'undetermined') return <Screen><ActivityIndicator /></Screen>;

  return (
    <Screen style={{ padding: 0 }}>
      <MapView style={{ flex: 1 }} initialRegion={region}>
        {coords && <Marker coordinate={coords} title="You" pinColor={colors.accent} />}
        {QUESTS.map(q => (
          <View key={q.id}>
            <Marker coordinate={{ latitude: q.lat, longitude: q.lng }} title={q.title} description={q.description} onCalloutPress={() => router.push(`/quests/${q.id}`)} />
            <Circle center={{ latitude: q.lat, longitude: q.lng }} radius={q.radius} strokeColor="rgba(66,180,137,0.6)" fillColor="rgba(66,180,137,0.15)" />
          </View>
        ))}
      </MapView>
      <Card style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
        <H1>Local Quest</H1>
        <Muted>Tap a pin to view a quest. Enter the circle and check in to complete it.</Muted>
        <Button title="View Quests" onPress={() => router.push('/quests')} />
      </Card>
    </Screen>
  );
}
