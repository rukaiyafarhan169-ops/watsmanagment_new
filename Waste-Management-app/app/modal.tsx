// app/modal.tsx
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Platform, StyleSheet, View, Text } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>This is your modal!</Text>
      <View style={styles.separator} />
      <Text style={styles.body}>
        You can edit this screen in <Text style={styles.code}>app/modal.tsx</Text>
      </Text>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  separator: { height: 1, width: '80%', backgroundColor: '#ccc', marginVertical: 20 },
  body: { fontSize: 16, textAlign: 'center' },
  code: { fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', fontSize: 14 },
});
