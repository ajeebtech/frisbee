import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';

export default function RoutineScreen() {
  return (
    <ThemedView style={styles.container}>
      <Text className="text-xl font-bold">Daily Routine</Text>
      <Text className="text-gray-500 mt-2">Placeholder for Routine UI</Text>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
