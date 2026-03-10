import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';

export function EventsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Events & Festivals</Text>
      <View style={{ marginTop: 12 }}>
        <Text>Calendar, listing, and registration flow lives here.</Text>
      </View>
    </SafeAreaView>
  );
}
