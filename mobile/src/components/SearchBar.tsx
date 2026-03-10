import React from 'react';
import { TextInput, View, StyleSheet } from 'react-native';

export function SearchBar({ value, onChangeText }: { value: string; onChangeText: (text: string) => void }) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search places, events, shops, services"
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  input: { paddingHorizontal: 16, paddingVertical: 12, fontSize: 16 }
});
