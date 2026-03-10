import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export function PlaceCard({ name, rating, distance }: { name: string; rating: number; distance: string }) {
  return (
    <TouchableOpacity style={{ backgroundColor: '#fff', borderRadius: 14, padding: 12, marginBottom: 10 }}>
      <Text style={{ fontWeight: '700', fontSize: 16 }}>{name}</Text>
      <Text>⭐ {rating} · {distance}</Text>
    </TouchableOpacity>
  );
}
