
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
  { code: 'WP', name: 'மேற்கு மாகாணம்' },
  { code: 'CP', name: 'மத்திய மாகாணம்' },
  { code: 'SP', name: 'தெற்கு மாகாணம்' },
  { code: 'NP', name: 'வட மாகாணம்' },
  { code: 'EP', name: 'கிழக்கு மாகாணம்' },
  { code: 'NWP', name: 'வடமேற்கு மாகாணம்' },
  { code: 'NC', name: 'வடமத்திய மாகாணம்' },
  { code: 'UP', name: 'ஊவா மாகாணம்' },
  { code: 'SPB', name: 'சபரகமுவ மாகாணம்' },
];

const districtsByProvince: Record<string, string[]> = {
  WP: ['கொழும்பு', 'கம்பஹா', 'களுத்துறை'],
  CP: ['கண்டி', 'மாத்தளை', 'நுவரெலியா'],
  SP: ['காலி', 'மாத்தறை', 'ஹம்பாந்தோட்டை'],
  NP: ['யாழ்ப்பாணம்', 'கிளிநொச்சி', 'மன்னார்', 'வவுனியா', 'முல்லைத்தீவு'],
  EP: ['திருகோணமலை', 'பட்டிக்கலோ', 'அம்பாறை'],
  NWP: ['குருநாகல்', 'புத்தளம்'],
  NC: ['அனுராதபுரம்', 'பொலன்னறுவை'],
  UP: ['பதுளை', 'மொனராகலை'],
  SPB: ['ரத்னபுரி', 'கேகாலை'],
};

export default function Page4Ta() {
  const router = useRouter();
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [districts, setDistricts] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    பெயர்: '',
    தேசிய_அடையாள_எண்: '',
    தொலைபேசி_எண்: '',
    வீட்டு_எண்: '',
    அஞ்சல்_கோடு: '',
    பயனர்_பெயர்: '',
    கடவுச்சொல்: '',
    கடவுச்சொல்_உறுதிப்படுத்தவும்: '',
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
      if (formData.கடவுச்சொல் !== formData.கடவுச்சொல்_உறுதிப்படுத்தவும்) {
        Alert.alert('பிழை', 'கடவுச்சொற்கள் பொருந்தவில்லை');
        return;
      }
      if (!selectedProvince) {
        Alert.alert('தயவுசெய்து மாகாணத்தைத் தேர்ந்தெடுக்கவும்');
        return;
      }
      if (!selectedDistrict) {
        Alert.alert('தயவுசெய்து மாவட்டத்தைத் தேர்ந்தெடுக்கவும்');
        return;
      }

      const userData = {
      fullName: formData.பெயர்,
  nicNumber: formData.தேசிய_அடையாள_எண்,
  phoneNumber: formData.தொலைபேசி_எண்,
  houseNumber: formData.வீட்டு_எண்,
  postalCode: formData.அஞ்சல்_கோடு,
  province: selectedProvince,
  district: selectedDistrict,
  username: formData.பயனர்_பெயர்,
  password: formData.கடவுச்சொல்,
      };

      try {
        const response = await fetch('http://192.168.8.152:3000/signup_ta', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        });

        const result = await response.json();

        if (response.ok) {
          Alert.alert('பதிவு வெற்றிகரமாக முடிந்தது!', 'இப்போது உள்நுழையலாம்', [
            {
              text: 'சரி',
              onPress: () => {
                setMode('login');
                setFormData(prev => ({
                  ...prev,
                  பயனர்_பெயர்: prev.பயனர்_பெயர்,
                  கடவுச்சொல்: prev.கடவுச்சொல்,
                }));
              },
            },
          ]);
        } else {
          Alert.alert('பிழை', result.message || 'பதிவு தோல்வியடைந்தது');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('பிழை', 'இணையம் அல்லது சேவையக பிரச்சனை');
      }
    } else {
      const loginData = {
        username: formData.பயனர்_பெயர்,
        password: formData.கடவுச்சொல்,
      };

      try {
        const response = await fetch('http://192.168.8.152:3000/login_ta', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(loginData),
        });
        const result = await response.json();

        if (response.ok) {
          Alert.alert('உள்நுழைவு வெற்றிகரமாக முடிந்தது!', '', [
            { text: 'சரி', onPress: () => router.replace('/ta_main') },
          ]);
        } else {
          Alert.alert('பிழை', result.message || 'உள்நுழைவு தோல்வி');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('பிழை', 'இணையம் அல்லது சேவையக பிரச்சனை');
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
            <Text style={styles.header}>ஸ்மார்ட் குப்பை</Text>

            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[styles.toggleButton, mode === 'signup' ? styles.activeToggle : styles.inactiveToggle]}
                onPress={() => setMode('signup')}
              >
                <Text style={[styles.toggleText, mode === 'signup' ? styles.activeToggleText : styles.inactiveToggleText]}>
                  பதிவு
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toggleButton, mode === 'login' ? styles.activeToggle : styles.inactiveToggle]}
                onPress={() => setMode('login')}
              >
                <Text style={[styles.toggleText, mode === 'login' ? styles.activeToggleText : styles.inactiveToggleText]}>
                  உள்நுழைவு
                </Text>
              </TouchableOpacity>
            </View>

            {mode === 'signup' && (
              <>
                <TextInput style={styles.input} placeholder="முழுப் பெயர்" value={formData.பெயர்} onChangeText={text => onChangeText('பெயர்', text)} />
                <TextInput style={styles.input} placeholder="தேசிய அடையாள எண்" value={formData.தேசிய_அடையாள_எண்} onChangeText={text => onChangeText('தேசிய_அடையாள_எண்', text)} />
                <TextInput style={styles.input} placeholder="தொலைபேசி எண்" keyboardType="phone-pad" value={formData.தொலைபேசி_எண்} onChangeText={text => onChangeText('தொலைபேசி_எண்', text)} />
                <TextInput style={styles.input} placeholder="வீட்டு எண்" value={formData.வீட்டு_எண்} onChangeText={text => onChangeText('வீட்டு_எண்', text)} />
                <TextInput style={styles.input} placeholder="அஞ்சல் குறியீடு" keyboardType="numeric" value={formData.அஞ்சல்_கோடு} onChangeText={text => onChangeText('அஞ்சல்_கோடு', text)} />

                <Text style={styles.label}>மாகாணம்</Text>
                <View style={styles.pickerWrapper}>
                  <Picker selectedValue={selectedProvince} onValueChange={value => setSelectedProvince(value)}>
                    <Picker.Item label="மாகாணத்தைத் தேர்ந்தெடுக்கவும்..." value="" />
                    {provinces.map(p => (
                      <Picker.Item key={p.code} label={p.name} value={p.code} />
                    ))}
                  </Picker>
                </View>

                <Text style={styles.label}>மாவட்டம்</Text>
                <View style={styles.pickerWrapper}>
                  <Picker selectedValue={selectedDistrict} enabled={districts.length > 0} onValueChange={value => setSelectedDistrict(value)}>
                    <Picker.Item label="மாவட்டத்தைத் தேர்ந்தெடுக்கவும்..." value="" />
                    {districts.map((d, i) => (
                      <Picker.Item key={i} label={d} value={d} />
                    ))}
                  </Picker>
                </View>

                <TextInput style={styles.input} placeholder="பயனர் பெயர்" value={formData.பயனர்_பெயர்} onChangeText={text => onChangeText('பயனர்_பெயர்', text)} autoCapitalize="none" />
                <TextInput style={styles.input} placeholder="கடவுச்சொல்" secureTextEntry value={formData.கடவுச்சொல்} onChangeText={text => onChangeText('கடவுச்சொல்', text)} />
                <TextInput style={styles.input} placeholder="கடவுச்சொல் உறுதிப்படுத்தவும்" secureTextEntry value={formData.கடவுச்சொல்_உறுதிப்படுத்தவும்} onChangeText={text => onChangeText('கடவுச்சொல்_உறுதிப்படுத்தவும்', text)} />
              </>
            )}

            {mode === 'login' && (
              <>
                <TextInput style={styles.input} placeholder="பயனர் பெயர்" value={formData.பயனர்_பெயர்} onChangeText={text => onChangeText('பயனர்_பெயர்', text)} autoCapitalize="none" />
                <TextInput style={styles.input} placeholder="கடவுச்சொல்" secureTextEntry value={formData.கடவுச்சொல்} onChangeText={text => onChangeText('கடவுச்சொல்', text)} />
              </>
            )}

            <TouchableOpacity style={styles.submitButton} onPress={onSubmit}>
              <Text style={styles.submitButtonText}>{mode === 'signup' ? 'பதிவு செய்யவும்' : 'உள்நுழையவும்'}</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  linearBackground: { flex: 1, width: '100%', height: '100%' },
  container: { paddingTop: 80, paddingBottom: 60, paddingHorizontal: 30, alignItems: 'center', justifyContent: 'flex-start' },
  header: { fontSize: 28, fontWeight: '900', color: '#000', marginBottom: 35 },
  toggleContainer: { flexDirection: 'row', marginBottom: 25, borderWidth: 1, borderColor: '#999', borderRadius: 12, overflow: 'hidden' },
  toggleButton: { flex: 1, paddingVertical: 10, paddingHorizontal: 30, borderRadius: 12 },
  activeToggle: { backgroundColor: '#28a745' },
  inactiveToggle: { backgroundColor: '#fff' },
  toggleText: { fontWeight: 'bold', fontSize: 14, textAlign: 'center' },
  activeToggleText: { color: '#fff' },
  inactiveToggleText: { color: '#000' },
  input: { backgroundColor: '#fff', height: 40, borderRadius: 6, paddingHorizontal: 12, marginBottom: 10, width: '100%' },
  pickerWrapper: { backgroundColor: '#fff', borderRadius: 6, marginBottom: 10, width: '100%' },
  label: { alignSelf: 'flex-start', marginBottom: 4, fontWeight: '600', color: '#000' },
  submitButton: { marginTop: 10, backgroundColor: '#28a745', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 25, alignSelf: 'center' },
  submitButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
