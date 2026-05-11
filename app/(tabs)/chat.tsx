import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useChat } from '@ai-sdk/react';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function ChatScreen() {
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: '/api/chat',
  });

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      <ScrollView className="flex-1 p-4" contentContainerStyle={{ paddingBottom: 20 }}>
        {messages.map(m => (
          <View key={m.id} className={`mb-4 p-3 rounded-lg max-w-[80%] ${m.role === 'user' ? 'bg-blue-500 self-end rounded-tr-none' : 'bg-gray-200 self-start rounded-tl-none'}`}>
            <Text className={m.role === 'user' ? 'text-white' : 'text-black'}>
              {m.content}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View className="flex-row p-3 bg-white border-t border-gray-200 items-center">
        <TextInput
          className="flex-1 bg-gray-100 rounded-full px-4 py-2 mr-2"
          value={input}
          onChangeText={(text) => handleInputChange({ target: { value: text } } as any)}
          placeholder="Ask me anything..."
        />
        <TouchableOpacity 
          onPress={(e) => handleSubmit(e as any)}
          className="bg-blue-500 p-2 rounded-full"
        >
          <IconSymbol size={24} name="paperplane.fill" color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
