import React, { useState, useEffect } from 'react'; 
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
  BackHandler,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

const windowHeight = Dimensions.get('window').height;
const windowWidth = Dimensions.get('window').width;

const complaintTypes = [
  'Overflowing Bin',
  'Garbage not collected',
  'Illegal Dumping',
  'Hazardous Waste',
  'Dead Animal',
  'Others',
];

const priorityLevels = ['High', 'Medium', 'Low'];

export default function Seven() {
  const router = useRouter();

  const [complaintType, setComplaintType] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [priority, setPriority] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Handle Android back button
  useEffect(() => {
    const backAction = () => {
      router.push('/six');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access gallery is required!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled && result.assets.length > 0) {
      const asset = result.assets[0];
      setImageUri(asset.uri);

      if (asset.base64) {
        setImageBase64(`data:image/jpeg;base64,${asset.base64}`);
      } else {
        const base64 = await FileSystem.readAsStringAsync(asset.uri, { encoding: 'base64' });
        setImageBase64(`data:image/jpeg;base64,${base64}`);
      }
    }
  };

  const validateAndSubmit = async () => {
    if (!complaintType) return alert('Please select complaint type');
    if (!description.trim()) return alert('Please enter a description');
    if (!location.trim()) return alert('Please enter location');
    if (!priority) return alert('Please select priority');
    if (!contactName.trim() || !contactInfo.trim())
      return alert('Please enter contact name and info');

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
          imageUri: imageBase64, // ✅ send base64 string to match backend
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Success', '✅ Thank you! Your report has been submitted.');
        setComplaintType('');
        setDescription('');
        setLocation('');
        setPriority('');
        setContactName('');
        setContactInfo('');
        setImageUri(null);
        setImageBase64(null);
      } else {
        Alert.alert('Error', data.message || 'Failed to submit complaint');
      }
    } catch (error) {
      Alert.alert('Error', 'Network error or server unavailable');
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
            <Text style={styles.title}>File Your Complaint</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Complaint Type</Text>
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
              <Text style={styles.label}>Upload Photo (optional)</Text>
              <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                {imageUri ? (
                  <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                ) : (
                  <Text style={styles.imagePickerText}>Tap to select image</Text>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                multiline
                placeholder="Describe the issue..."
                value={description}
                onChangeText={setDescription}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter location/address"
                value={location}
                onChangeText={setLocation}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Priority</Text>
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
              <Text style={styles.label}>Contact Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Your full name"
                value={contactName}
                onChangeText={setContactName}
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Contact Email or Mobile</Text>
              <TextInput
                style={styles.input}
                placeholder="Email or Mobile"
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
                {submitting ? 'Submitting...' : 'Submit Report'}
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
    borderRadius: 0,
    padding: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  phoneWrapper: {
    height: windowHeight,
    width: windowWidth,
    borderRadius: 0,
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
    shadowRadius: 20,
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
