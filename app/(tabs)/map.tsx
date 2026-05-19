import YandexMap, { MapMarker } from '@/components/yandex-map';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Замените на ваш ключ: https://developer.tech.yandex.ru/
const YANDEX_API_KEY = 'ad5d3527-e3ab-4c16-b74f-ff4ff1663146';
const INITIAL_MARKERS: MapMarker[] = [
  { lat: 55.7558, lon: 37.6176, title: 'Москва', color: '#FC3F1D' },
  { lat: 55.7609, lon: 37.6182, title: 'Точка 2', color: '#1DB8FC' },
];
export default function MapScreen() {
  const [tappedCoords, setTappedCoords] = useState<{ lat: number; lon: number } | null>(null);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webPlaceholder}>
        <Text style={styles.webText}>Карта доступна только на iOS и Android</Text>
      </View>
    );
  }
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Яндекс Карта</Text>
        {tappedCoords && (
          <Text style={styles.coords}>
            {tappedCoords.lat.toFixed(5)}, {tappedCoords.lon.toFixed(5)}
          </Text>
        )}
      </View>
      <YandexMap
        apiKey={YANDEX_API_KEY}
        center={{ lat: 55.7558, lon: 37.6176 }}
        zoom={12}
        markers={INITIAL_MARKERS}
        onMapPress={setTappedCoords}
        style={styles.map}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FC3F1D',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  coords: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
  map: {
    flex: 1,
  },
  webPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  webText: {
    fontSize: 16,
    color: '#666',
  },
});
