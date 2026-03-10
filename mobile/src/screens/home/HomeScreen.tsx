import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { SearchBar } from '../../components/SearchBar';
import { CategoryGrid } from '../../components/CategoryGrid';
import { EventCard } from '../../components/EventCard';

export function HomeScreen() {
  const [q, setQ] = useState('');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 30, fontWeight: '800', marginBottom: 12 }}>My Neemuch</Text>
        <SearchBar value={q} onChangeText={setQ} />

        <View style={{ marginTop: 16 }}>
          <CategoryGrid />
        </View>

        <Text style={{ marginTop: 20, marginBottom: 10, fontSize: 22, fontWeight: '700' }}>Upcoming Events</Text>
        <EventCard title="Neemuch Cultural Fair" date="12 Feb, 6:00 PM" venue="City Ground" />
        <EventCard title="Temple Festival" date="15 Feb, 8:00 AM" venue="Sukhanand Dham" />
      </ScrollView>
    </SafeAreaView>
  );
}
