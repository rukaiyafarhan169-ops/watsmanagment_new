import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { setLanguage } from './i18n'; // adjust if needed
import { useRouter } from 'expo-router';

export default function LanguageScreen() {
  const router = useRouter();

  const handleLanguageChange = async (lang: string) => {
    await setLanguage(lang);
    router.push('/'); // navigate to home screen (index.tsx)
  };

  return (
    <View style={styles.container}>
      <Button title="English" onPress={() => handleLanguageChange('en')} />
      <Button title="සිංහල" onPress={() => handleLanguageChange('si')} />
      <Button title="தமிழ்" onPress={() => handleLanguageChange('ta')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
    padding: 20,
  },
});