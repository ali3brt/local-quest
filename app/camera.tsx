import React, { useEffect, useRef, useState } from 'react';
import { Screen, H1, Muted, Text } from '@/components/Themed';
import { View, Dimensions } from 'react-native';
import { Camera, CameraType } from 'expo-camera';

export default function ClueCamera(){
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [ready, setReady] = useState(false);
  const camRef = useRef<Camera | null>(null);

  useEffect(() => { if (!permission) requestPermission(); }, [permission]);

  if (!permission) return <Screen />;
  if (!permission.granted) return <Screen><H1>Camera permission needed</H1></Screen>;

  const { width } = Dimensions.get('window');

  return (
    <Screen style={{ padding: 0 }}>
      <Camera ref={r=>camRef.current=r} style={{ flex: 1 }} type={CameraType.back} onCameraReady={() => setReady(true)} />
      {/* Overlay */}
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: width*0.6, height: width*0.6, borderWidth: 2, borderColor: 'white', borderRadius: 12 }} />
        <Text style={{ position: 'absolute', bottom: 30, textAlign: 'center', width: '100%' }}>
          Align the clue target inside the frame
        </Text>
      </View>
    </Screen>
  );
}
