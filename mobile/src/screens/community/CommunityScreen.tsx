import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';

export function CommunityScreen() {
  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>Community Forum</Text>
      <View style={{ marginTop: 12 }}>
        <Text>Post, like, comment, report, and moderation indicators.</Text>
      </View>
    </SafeAreaView>
  );
}
