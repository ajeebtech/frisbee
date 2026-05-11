import React from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import { BusinessFormState, Officer } from './demo-tools';

interface RegistrationFormProps {
  state: BusinessFormState;
  setField: (field: string, value: string) => void;
}

export function RegistrationForm({ state, setField }: RegistrationFormProps) {
  return (
    <ScrollView className="flex-1 p-4 bg-white rounded-lg border border-gray-200">
      <Text className="text-xl font-bold mb-4">Business Registration</Text>
      
      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-1">Business Name</Text>
        <TextInput
          className="border border-gray-300 rounded-md p-2"
          value={state.businessName}
          onChangeText={(v) => setField('businessName', v)}
          placeholder="Enter business name"
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-1">Entity Type</Text>
        <TextInput
          className="border border-gray-300 rounded-md p-2"
          value={state.entityType}
          onChangeText={(v) => setField('entityType', v)}
          placeholder="e.g. LLC, Corporation"
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-1">State of Formation</Text>
        <TextInput
          className="border border-gray-300 rounded-md p-2"
          value={state.stateOfFormation}
          onChangeText={(v) => setField('stateOfFormation', v)}
          placeholder="e.g. Delaware"
        />
      </View>

      <View className="mb-4">
        <Text className="text-sm font-medium text-gray-700 mb-1">Agent Name</Text>
        <TextInput
          className="border border-gray-300 rounded-md p-2"
          value={state.agentName}
          onChangeText={(v) => setField('agentName', v)}
          placeholder="Registered agent name"
        />
      </View>

      <View className="mt-4">
        <Text className="text-lg font-semibold mb-2">Officers ({state.officers.length})</Text>
        {state.officers.map((officer, index) => (
          <View key={index} className="p-3 bg-gray-50 rounded-md mb-2 border border-gray-100">
            <Text className="font-medium">{officer.name}</Text>
            <Text className="text-xs text-gray-500">{officer.title}</Text>
            <Text className="text-xs text-gray-400">{officer.address}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
