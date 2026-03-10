import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const categories = ['Food & Drink', 'Attractions', 'Events', 'Shopping', 'Services'];

export function CategoryGrid() {
  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => item}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <TouchableOpacity style={{ marginRight: 12, alignItems: 'center' }}>
          <View style={{ height: 56, width: 56, borderRadius: 28, backgroundColor: '#fde68a', marginBottom: 8 }} />
          <Text>{item}</Text>
        </TouchableOpacity>
      )}
    />
  );
}
