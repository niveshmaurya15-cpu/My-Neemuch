import React from 'react';
import { Text, View } from 'react-native';

export function EventCard({ title, date, venue }: { title: string; date: string; venue: string }) {
  return (
    <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 10 }}>
      <Text style={{ fontWeight: '700', fontSize: 16 }}>{title}</Text>
      <Text>{date}</Text>
      <Text>{venue}</Text>
    </View>
  );
}
