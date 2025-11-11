import { InstallPrompt } from '@/components/install-prompt';
import { DatabaseProvider } from '@nozbe/watermelondb/DatabaseProvider';
import React from 'react';
import { Platform, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { AddTodo } from '../../src/components/AddTodo';
import { TodoList } from '../../src/components/TodoList';
import { database } from '../../src/database';

export default function HomeScreen() {
  return (
    <DatabaseProvider database={database}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>WatermelonDB Todo</Text>
          <Text style={styles.subtitle}>Powered by React Native + Expo</Text>
        </View>
        <AddTodo />
        <TodoList />
        <InstallPrompt />
      </SafeAreaView>
    </DatabaseProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    ...(Platform.OS === 'web' && {
      maxWidth: 800,
      width: '100%',
      alignSelf: 'center',
    }),
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: 'white',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 4,
  },
});
