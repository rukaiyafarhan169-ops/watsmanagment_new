import React, { useState, useEffect } from 'react'; 
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const windowHeight = Dimensions.get('window').height;

type ProvinceCode = 'WP' | 'CP' | 'SP' | 'NP' | 'EP' | 'NWP' | 'NC' | 'UP' | 'SPB';

export default function Three() {
  const router = useRouter();

  const provinces = [
    { code: 'WP', name: 'Western Province' },
    { code: 'CP', name: 'Central Province' },
    { code: 'SP', name: 'Southern Province' },
    { code: 'NP', name: 'Northern Province' },
    { code: 'EP', name: 'Eastern Province' },
    { code: 'NWP', name: 'North Western Province' },
    { code: 'NC', name: 'North Central Province' },
    { code: 'UP', name: 'Uva Province' },
    { code: 'SPB', name: 'Sabaragamuwa Province' },
  ];

  const districtsByProvince: Record<ProvinceCode, string[]> = {
    WP: ['Colombo', 'Gampaha', 'Kalutara'],
    CP: ['Kandy', 'Matale', 'Nuwara Eliya'],
    SP: ['Galle', 'Matara', 'Hambantota'],
    NP: ['Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu'],
    EP: ['Trincomalee', 'Batticaloa', 'Ampara'],
    NWP: ['Kurunegala', 'Puttalam'],
    NC: ['Anuradhapura', 'Polonnaruwa'],
    UP: ['Badulla', 'Monaragala'],
    SPB: ['Ratnapura', 'Kegalle'],
  };

  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [province, setProvince] = useState<ProvinceCode | ''>('');
  const [district, setDistrict] = useState('');
  const [districts, setDistricts] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    fullName: '',
    nicNumber: '',
    phoneNumber: '',
    cityTown: '',
    streetVillage: '',
    houseNumber: '',
    postalCode: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [passwordHint, setPasswordHint] = useState(''); // ✅ New state for password hint

  useEffect(() => {
    if (province) {
      setDistricts(districtsByProvince[province] || []);
      setDistrict('');
    } else {
      setDistricts([]);
      setDistrict('');
    }
  }, [province]);

  const onChangeText = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // ✅ Real-time password hint
    if (field === 'password') {
      const upper = /[A-Z]/.test(value);
      const lower = /[a-z]/.test(value);
      const special = /[^A-Za-z0-9]/.test(value);

      if (!value) {
        setPasswordHint('');
      } else if (upper && lower && special) {
        setPasswordHint('✅ Strong password');
      } else {
        setPasswordHint('Password must include uppercase, lowercase, and special character.');
      }
    }
  };

  const onSubmit = async () => {
    if (mode === 'signup') {
      if (formData.password !== formData.confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }

      // ✅ Password validation
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).+$/;
      if (!passwordRegex.test(formData.password)) {
        Alert.alert(
          'Error',
          'Password must include at least one uppercase letter, one lowercase letter, and one special character.'
        );
        return;
      }

      const userData = { ...formData, province, district };

      try {
        const response = await fetch('http://192.168.8.152:3000/signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        });

        const result = await response.json();

        if (response.ok) {
          Alert.alert('Success', 'Signup successful! You can now login.');
          setMode('login');
        } else {
          Alert.alert('Error', result.message || 'Signup failed');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Network or server issue');
      }
    } else {
      // LOGIN
      try {
        const response = await fetch('http://192.168.8.152:3000/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: formData.username,
            password: formData.password,
          }),
        });

        const result = await response.json();

        if (response.ok) {
          Alert.alert('Success', 'Login successful!');
          router.push('/six');
        } else {
          Alert.alert('Error', result.message || 'Invalid credentials');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Network or server issue');
      }
    }
  };

  return (
    <LinearGradient
      colors={['#d9d9d9', '#999999', '#4f4f4f']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.fullScreenGradient}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.header}>Smart Trash</Text>

          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleButton, mode === 'signup' ? styles.activeToggle : styles.inactiveToggle]}
              onPress={() => setMode('signup')}
            >
              <Text style={[styles.toggleText, mode === 'signup' ? styles.activeToggleText : styles.inactiveToggleText]}>
                Sign Up
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toggleButton, mode === 'login' ? styles.activeToggle : styles.inactiveToggle]}
              onPress={() => setMode('login')}
            >
              <Text style={[styles.toggleText, mode === 'login' ? styles.activeToggleText : styles.inactiveToggleText]}>
                Login
              </Text>
            </TouchableOpacity>
          </View>

          {mode === 'signup' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={formData.fullName}
                onChangeText={text => onChangeText('fullName', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="NIC Number"
                value={formData.nicNumber}
                onChangeText={text => onChangeText('nicNumber', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                keyboardType="phone-pad"
                value={formData.phoneNumber}
                onChangeText={text => onChangeText('phoneNumber', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="City / Town"
                value={formData.cityTown}
                onChangeText={text => onChangeText('cityTown', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="Street / Village"
                value={formData.streetVillage}
                onChangeText={text => onChangeText('streetVillage', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="House Number"
                value={formData.houseNumber}
                onChangeText={text => onChangeText('houseNumber', text)}
              />
              <TextInput
                style={styles.input}
                placeholder="Postal Code"
                keyboardType="numeric"
                value={formData.postalCode}
                onChangeText={text => onChangeText('postalCode', text)}
              />

              <Text style={styles.label}>Province</Text>
              <Picker selectedValue={province} onValueChange={value => setProvince(value)} style={styles.picker}>
                <Picker.Item label="Select a province..." value="" />
                {provinces.map(p => (
                  <Picker.Item key={p.code} label={p.name} value={p.code} />
                ))}
              </Picker>

              <Text style={styles.label}>District</Text>
              <Picker
                selectedValue={district}
                onValueChange={value => setDistrict(value)}
                enabled={districts.length > 0}
                style={styles.picker}
              >
                <Picker.Item label="Select a district..." value="" />
                {districts.map((d, idx) => (
                  <Picker.Item key={idx} label={d} value={d} />
                ))}
              </Picker>

              <TextInput
                style={styles.input}
                placeholder="Username"
                value={formData.username}
                onChangeText={text => onChangeText('username', text)}
                autoCapitalize="none"
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={formData.password}
                onChangeText={text => onChangeText('password', text)}
              />
              {/* ✅ Password hint text */}
              {passwordHint !== '' && (
                <Text
                  style={{
                    color: passwordHint.includes('✅') ? 'lightgreen' : 'yellow',
                    marginBottom: 10,
                    fontSize: 13,
                  }}
                >
                  {passwordHint}
                </Text>
              )}

              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                secureTextEntry
                value={formData.confirmPassword}
                onChangeText={text => onChangeText('confirmPassword', text)}
              />
            </>
          )}

          {mode === 'login' && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Username"
                value={formData.username}
                onChangeText={text => onChangeText('username', text)}
                autoCapitalize="none"
              />
              <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={formData.password}
                onChangeText={text => onChangeText('password', text)}
              />
            </>
          )}

          <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
            <Text style={styles.submitButtonText}>{mode === 'signup' ? 'Sign Up' : 'Login'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fullScreenGradient: { flex: 1 },
  container: { padding: 20, minHeight: windowHeight },
  header: { fontSize: 28, fontWeight: '900', marginBottom: 20, color: '#000', textAlign: 'center' },
  toggleContainer: { flexDirection: 'row', marginBottom: 20 },
  toggleButton: { flex: 1, paddingVertical: 10, paddingHorizontal: 30, borderRadius: 12 },
  activeToggle: { backgroundColor: '#28a745' },
  inactiveToggle: { backgroundColor: '#fff' },
  toggleText: { textAlign: 'center', fontWeight: 'bold' },
  activeToggleText: { color: '#fff' },
  inactiveToggleText: { color: '#000' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 5, marginBottom: 10 },
  label: { marginTop: 10, marginBottom: 5, color: '#fff' },
  picker: { backgroundColor: '#fff', borderRadius: 5, marginBottom: 10 },
  submitButton: { backgroundColor: '#28a745', padding: 15, borderRadius: 25, marginTop: 20 },
  submitButtonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
