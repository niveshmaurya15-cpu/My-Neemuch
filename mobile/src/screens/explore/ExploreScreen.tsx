import React from 'react';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView, Text, View } from 'react-native';

export function ExploreScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 16 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Explore Neemuch</Text>
      </View>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 24.4735,
          longitude: 74.8723,
          latitudeDelta: 0.12,
          longitudeDelta: 0.12,
        }}
      >
        <Marker
          coordinate={{ latitude: 24.477, longitude: 74.87 }}
          title="Gandhi Sagar Dam"
          description="Popular attraction"
        />
      </MapView>
    </SafeAreaView>
  );
}
