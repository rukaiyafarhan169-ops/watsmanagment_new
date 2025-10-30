import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
  Alert,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';

const windowHeight = Dimensions.get('window').height;

const complaintTypes = [
  'බිඳුණු කුණු බඳුනක්',
  'කුණු රැස් කර නැත',
  'අනියම්ව කුණු විස්සීම',
  'අනිතර අපදාජනක අපද්‍රව්‍ය',
  'මළ සත්වයකු',
  'වෙනත්',
];

const priorityLevels = ['ඉහල', 'මධ්‍යම', 'අඩු'];

export default function Seven() {
  const [complaintType, setComplaintType] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('ගැලරි වෙත ප්‍රවේශය අවශ්‍ය වේ!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const validateAndSubmit = async () => {
    if (!complaintType) return alert('කරුණාකර පැමිණිලි වර්ගය තෝරන්න');
    if (!description.trim()) return alert('කරුණාකර විස්තරය ඇතුළත් කරන්න');
    if (!location.trim()) return alert('කරුණාකර ස්ථානය ඇතුළත් කරන්න');
    if (!priority) return alert('කරුණාකර ප්‍රමුඛතාවය තෝරන්න');
    if (!contactName.trim() || !contactInfo.trim())
      return alert('කරුණාකර නම සහ සම්බන්ධතා තොරතුරු ඇතුළත් කරන්න');

    setSubmitting(true);

    const serverURL = 'http://192.168.8.152:3000/submit-complaint';

    try {
      const response = await fetch(serverURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          complaintType,
          description,
          location,
          priority,
          contactName,
          contactInfo,
          imageUri,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('සාර්ථකයි', '✅ ඔබේ පැමිණිල්ල යවා ඇත. ස්තුතියි!');
        setComplaintType('');
        setDescription('');
        setLocation('');
        setPriority('');
        setContactName('');
        setContactInfo('');
        setImageUri(null);
      } else {
        Alert.alert('දෝෂයකි', data.message || 'පැමිණිල්ල යැවීම අසාර්ථක විය');
      }
    } catch (error) {
      Alert.alert('දෝෂයකි', 'ජාලයේ දෝෂයක් හෝ සේවාදායකය නොපවතිනවා විය හැක');
      console.error('Submit complaint error:', error);
    }

    setSubmitting(false);
  };

  return (
    <View style={styles.mockupFrame}>
      <View style={styles.phoneWrapper}>
        <LinearGradient
          colors={['#d9d9d9', '#999999', '#4f4f4f']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.container}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <Text style={styles.topRightText}>Smart Trash</Text>
            <Text style={styles.title}>ඔබේ පැමිණිල්ල යොමු කරන්න</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>පැමිණිලි වර්ගය</Text>
              <View style={styles.dropdownContainer}>
                {complaintTypes.map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.dropdownItem,
                      complaintType === type && styles.dropdownItemSelected,
                    ]}
                    onPress={() => setComplaintType(type)}
                  >
                    <Text
                      style={[
                        styles.dropdownText,
                        complaintType === type && styles.dropdownTextSelected,
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>ඡායාරූපයක් උඩුගත කරන්න (විකල්ප)</Text>
              <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                {imageUri ? (
                  <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                ) : (
                  <Text style={styles.imagePickerText}>ඡායාරූපයක් තෝරන්න</Text>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>විස්තරය</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                multiline
                placeholder="ගැටළුව විස්තර කරන්න..."
                value={description}
                onChangeText={setDescription}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>ස්ථානය</Text>
              <TextInput
                style={styles.input}
                placeholder="ස්ථානය / ලිපිනය ඇතුළත් කරන්න"
                value={location}
                onChangeText={setLocation}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>ප්‍රමුඛතාවය</Text>
              <View style={styles.dropdownContainer}>
                {priorityLevels.map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.dropdownItem,
                      priority === level && styles.dropdownItemSelected,
                    ]}
                    onPress={() => setPriority(level)}
                  >
                    <Text
                      style={[
                        styles.dropdownText,
                        priority === level && styles.dropdownTextSelected,
                      ]}
                    >
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>ඔබේ නම</Text>
              <TextInput
                style={styles.input}
                placeholder="ඔබේ සම්පූර්ණ නම"
                value={contactName}
                onChangeText={setContactName}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>දුරකථන අංකය හෝ ඊමේල්</Text>
              <TextInput
                style={styles.input}
                placeholder="ඊමේල් ලිපිනය හෝ දුරකථන අංකය"
                keyboardType="email-address"
                value={contactInfo}
                onChangeText={setContactInfo}
              />
            </View>

            <TouchableOpacity
              style={[styles.submitButton, submitting && styles.buttonDisabled]}
              onPress={validateAndSubmit}
              disabled={submitting}
            >
              <Text style={styles.submitButtonText}>
                {submitting ? 'යැවෙමින් පවතී...' : 'පැමිණිල්ල යවන්න'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </LinearGradient>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mockupFrame: {
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  phoneWrapper: {
    height: windowHeight * 0.9,
    borderRadius: 42,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: 360,
    height: 720,
    borderRadius: 40,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  scrollContainer: { padding: 20, paddingBottom: 40 },
  topRightText: {
    position: 'absolute',
    top: 15,
    right: 20,
    fontSize: 14,
    color: '#000',
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#222',
    marginTop: 40,
  },
  formGroup: { marginBottom: 20 },
  label: { marginBottom: 8, fontWeight: '600', fontSize: 14, color: '#333' },
  dropdownContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  dropdownItem: {
    borderWidth: 1,
    borderColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginRight: 10,
    marginBottom: 10,
  },
  dropdownItemSelected: { backgroundColor: '#4CAF50' },
  dropdownText: { color: '#333' },
  dropdownTextSelected: { color: 'white', fontWeight: '700' },
  imagePicker: {
    borderWidth: 1,
    borderColor: '#999',
    height: 150,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fafafa',
  },
  imagePickerText: { color: '#666', fontSize: 14 },
  imagePreview: { width: '100%', height: '100%', borderRadius: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  submitButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: { opacity: 0.6 },
  submitButtonText: { color: 'white', fontWeight: '700', fontSize: 16 },
});
