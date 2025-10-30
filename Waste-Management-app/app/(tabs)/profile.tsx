import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Profile() {
  const [username, setUsername] = useState('');
  const [userDetails, setUserDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchUserDetails = async () => {
    if (!username) {
      Alert.alert('Error', 'Please enter a username');
      return;
    }

    setLoading(true);
    setUserDetails(null);

    try {
      const response = await fetch(`http://192.168.8.152:3000/users/`);
      const data = await response.json();

      if (response.ok) {
        setUserDetails(data);
      } else {
        Alert.alert('Error', data.message || 'Could not fetch user details');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Network or server issue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient
      colors={['#d9d9d9', '#999999', '#4f4f4f']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.header}>User Profile</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.button} onPress={fetchUserDetails}>
          <Text style={styles.buttonText}>Fetch Details</Text>
        </TouchableOpacity>

        {loading && <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />}

        {userDetails && (
          <View style={styles.detailsContainer}>
            <Text style={styles.detail}>Full Name: {userDetails.fullName}</Text>
            <Text style={styles.detail}>NIC Number: {userDetails.nicNumber}</Text>
            <Text style={styles.detail}>Phone: {userDetails.phoneNumber}</Text>
            <Text style={styles.detail}>City/Town: {userDetails.cityTown}</Text>
            <Text style={styles.detail}>Street/Village: {userDetails.streetVillage}</Text>
            <Text style={styles.detail}>House Number: {userDetails.houseNumber}</Text>
            <Text style={styles.detail}>Postal Code: {userDetails.postalCode}</Text>
            <Text style={styles.detail}>Province: {userDetails.province}</Text>
            <Text style={styles.detail}>District: {userDetails.district}</Text>
            <Text style={styles.detail}>Username: {userDetails.username}</Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 5, marginBottom: 10 },
  button: { backgroundColor: '#1E90FF', padding: 15, borderRadius: 5, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  detailsContainer: { marginTop: 20, backgroundColor: '#333', padding: 15, borderRadius: 5 },
  detail: { color: '#fff', marginBottom: 5 },
});
