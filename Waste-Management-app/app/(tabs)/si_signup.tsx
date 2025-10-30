
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const provinces = [
  { code: 'WP', name: 'බස්නාහිර පළාත' },
  { code: 'CP', name: 'මධ්‍යම පළාත' },
  { code: 'SP', name: 'දක්ෂිණ පළාත' },
  { code: 'NP', name: 'උතුරු පළාත' },
  { code: 'EP', name: 'නැගෙනහිර පළාත' },
  { code: 'NWP', name: 'උතුරු බස්නාහිර පළාත' },
  { code: 'NC', name: 'උතුරු මධ්‍යම පළාත' },
  { code: 'UP', name: 'ඌව පළාත' },
  { code: 'SPB', name: 'සබරගමුව පළාත' },
];

const districtsByProvince: Record<string, string[]> = {
  WP: ['කොළඹ', 'ගම්පහ', 'කළුතර'],
  CP: ['කන්ද', 'මතාලේ', 'නුවර එළිය'],
  SP: ['ගාල්ල', 'මතර', 'හම්බන්තොට'],
  NP: ['යාපනය', 'කිලිනොච්චි', 'මාන්න', 'වවුනියාව', 'මුලතිව්'],
  EP: ['ත්රිකුණාමලය', 'බත්තරමුල්ල', 'ඇම්පාර'],
  NWP: ['කුරුණෑගල', 'පුත්තලම'],
  NC: ['අනුරාධපුර', 'පොලොන්නරුව'],
  UP: ['බදුල්ල', 'මොණරගල'],
  SPB: ['රත්නපුර', 'කෑගල්ල'],
};

export default function Page4() {
  const router = useRouter();
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [districts, setDistricts] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    නම: '',
    ජා_හැ: '',
    දුරකථන_අංකය: '',
    ගෘහ_අංකය: '',
    පින්_කේතය: '',
    පරිශීලක_නම: '',
    මුරපදය: '',
    මුරපදය_තහවුරු_කිරීම: '',
  });

  useEffect(() => {
    if (selectedProvince) {
      setDistricts(districtsByProvince[selectedProvince] || []);
      setSelectedDistrict('');
    } else {
      setDistricts([]);
      setSelectedDistrict('');
    }
  }, [selectedProvince]);

  const onChangeText = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const onSubmit = async () => {
    if (mode === 'signup') {
      // Password match validation
      if (formData.මුරපදය !== formData.මුරපදය_තහවුරු_කිරීම) {
        Alert.alert('දෝෂයකි', 'මුරපද නොගැලපේ');
        return;
      }

      // Province & district validations
      if (!selectedProvince) {
        Alert.alert('කරුණාකර පළාත තෝරන්න');
        return;
      }
      if (!selectedDistrict) {
        Alert.alert('කරුණාකර දිස්ත්‍රික්කය තෝරන්න');
        return;
      }

      // Prepare clean user data
      const userData = {
        නම: formData.නම,
        ජා_හැ: formData.ජා_හැ,
        දුරකථන_අංකය: formData.දුරකථන_අංකය,
        ගෘහ_අංකය: formData.ගෘහ_අංකය,
        පින්_කේතය: formData.පින්_කේතය,
        province: selectedProvince,
        district: selectedDistrict,
        පරිශීලක_නම: formData.පරිශීලක_නම,
        මුරපදය: formData.මුරපදය,
      };
      console.log("Sending data:", userData);
      console.log('Sending data:', JSON.stringify(userData));
      console.log('Keys being sent:', Object.keys(userData));

      try {
        const response = await fetch('http://192.168.8.152:3000/signup_si', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        });

        const result = await response.json();

        if (response.ok) {
          Alert.alert('සයින් අප් සාර්ථකයි!', 'ඔබ දැන් ලොග් ඉන් විය හැක', [
            {
              text: 'OK',
              onPress: () => {
                setMode('login');
                setFormData(prev => ({
                  ...prev,
                  පරිශීලක_නම: prev.පරිශීලක_නම,
                  මුරපදය: prev.මුරපදය,
                }));
              },
            },
          ]);
        } else {
          Alert.alert('දෝෂයකි', result.message || 'Signup failed');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('දෝෂයකි', 'Network or server issue');
      }
    } else {
      // Login action
      const loginData = {
        පරිශීලක_නම: formData.පරිශීලක_නම,
        මුරපදය: formData.මුරපදය,
      };

      try {
        const response = await fetch('http://192.168.8.152:3000/login_si', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData),
        });
        const result = await response.json();

        if (response.ok) {
          Alert.alert('ලොග් ඉන් සාර්ථකයි!', '', [
            { text: 'OK', onPress: () => router.replace('/si_five') },
          ]);
        } else {
          Alert.alert('දෝෂයකි', result.message || 'Login failed');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('දෝෂයකි', 'Network or server issue');
      }
    }
  };

  return (
    <View style={styles.outerWrapper}>
      <LinearGradient
        colors={['#d9d9d9', '#999999', '#4f4f4f']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.linearBackground}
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
            <Text style={styles.header}>ස්මාර්ට් ත්‍රෑෂ්</Text>

            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[styles.toggleButton, mode === 'signup' ? styles.activeToggle : styles.inactiveToggle]}
                onPress={() => setMode('signup')}
              >
                <Text style={[styles.toggleText, mode === 'signup' ? styles.activeToggleText : styles.inactiveToggleText]}>
                  සායින් අප්
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toggleButton, mode === 'login' ? styles.activeToggle : styles.inactiveToggle]}
                onPress={() => setMode('login')}
              >
                <Text style={[styles.toggleText, mode === 'login' ? styles.activeToggleText : styles.inactiveToggleText]}>
                  ලොග් ඉන්
                </Text>
              </TouchableOpacity>
            </View>

            {mode === 'signup' && (
              <>
                <TextInput style={styles.input} placeholder="සම්පූර්ණ නම" value={formData.නම} onChangeText={text => onChangeText('නම', text)} />
                <TextInput style={styles.input} placeholder="ජා. හැ. අංකය" value={formData.ජා_හැ} onChangeText={text => onChangeText('ජා_හැ', text)} />
                <TextInput style={styles.input} placeholder="දුරකථන අංකය" keyboardType="phone-pad" value={formData.දුරකථන_අංකය} onChangeText={text => onChangeText('දුරකථන_අංකය', text)} />
                <TextInput style={styles.input} placeholder="ගෘහ අංකය" value={formData.ගෘහ_අංකය} onChangeText={text => onChangeText('ගෘහ_අංකය', text)} />
                <TextInput style={styles.input} placeholder="පින් කේතය" keyboardType="numeric" value={formData.පින්_කේතය} onChangeText={text => onChangeText('පින්_කේතය', text)} />

                <Text style={styles.label}>පළාත</Text>
                <View style={styles.pickerWrapper}>
                  <Picker selectedValue={selectedProvince} onValueChange={value => setSelectedProvince(value)}>
                    <Picker.Item label="පළාත තෝරන්න..." value="" />
                    {provinces.map(p => (
                      <Picker.Item key={p.code} label={p.name} value={p.code} />
                    ))}
                  </Picker>
                </View>

                <Text style={styles.label}>දිස්ත්‍රික්කය</Text>
                <View style={styles.pickerWrapper}>
                  <Picker selectedValue={selectedDistrict} enabled={districts.length > 0} onValueChange={value => setSelectedDistrict(value)}>
                    <Picker.Item label="දිස්ත්‍රික්කය තෝරන්න..." value="" />
                    {districts.map((d, i) => (
                      <Picker.Item key={i} label={d} value={d} />
                    ))}
                  </Picker>
                </View>

                <TextInput style={styles.input} placeholder="පරිශීලක නම" value={formData.පරිශීලක_නම} onChangeText={text => onChangeText('පරිශීලක_නම', text)} autoCapitalize="none" />
                <TextInput style={styles.input} placeholder="මුරපදය" secureTextEntry value={formData.මුරපදය} onChangeText={text => onChangeText('මුරපදය', text)} />
                <TextInput style={styles.input} placeholder="මුරපදය තහවුරු කිරීම" secureTextEntry value={formData.මුරපදය_තහවුරු_කිරීම} onChangeText={text => onChangeText('මුරපදය_තහවුරු_කිරීම', text)} />
              </>
            )}

            {mode === 'login' && (
              <>
                <TextInput style={styles.input} placeholder="පරිශීලක නම" value={formData.පරිශීලක_නම} onChangeText={text => onChangeText('පරිශීලක_නම', text)} autoCapitalize="none" />
                <TextInput style={styles.input} placeholder="මුරපදය" secureTextEntry value={formData.මුරපදය} onChangeText={text => onChangeText('මුරපදය', text)} />
              </>
            )}

            <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
              <Text style={styles.submitButtonText}>{mode === 'signup' ? 'සායින් අප් වන්න' : 'ලොග් ඉන් වන්න'}</Text>
            </TouchableOpacity>

          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linearBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    paddingTop: 80,
    paddingBottom: 60,
    paddingHorizontal: 30,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  header: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000',
    marginBottom: 35,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 12,
    overflow: 'hidden',
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  activeToggle: {
    backgroundColor: '#28a745',
  },
  inactiveToggle: {
    backgroundColor: '#fff',
  },
  toggleText: {
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  activeToggleText: {
    color: '#fff',
  },
  inactiveToggleText: {
    color: '#000',
  },
  input: {
    backgroundColor: '#fff',
    height: 40,
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 10,
    width: '100%',
  },
  pickerWrapper: {
    backgroundColor: '#fff',
    borderRadius: 6,
    marginBottom: 10,
    width: '100%',
  },
  label: {
    alignSelf: 'flex-start',
    marginBottom: 4,
    fontWeight: '600',
    color: '#000',
  },
  submitButton: {
    marginTop: 10,
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignSelf: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
