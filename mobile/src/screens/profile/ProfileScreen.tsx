import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';

export function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Profile</Text>
      <View style={{ marginTop: 12 }}>
        <Text>Saved places, favorites, event registrations, account settings.</Text>
      </View>
    </SafeAreaView>
  );
}
