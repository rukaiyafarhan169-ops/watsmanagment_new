
import React, { useState } from "react";       
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

// Define a type for form data
type FormData = {
  name: string;
  phone: string;
  address: string;
  compostType: string;
  weight: string;
  collectionDate: string;
};

export default function CompostRegister() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    address: "",
    compostType: "",
    weight: "",
    collectionDate: "",
  });

  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Properly typed handleChange function
  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const serverURL = 'http://192.168.8.152:3000/submit-compost';

  // Submit main form (name, phone, address)
  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert("கிருப்பாய்வை பூர்த்தி செய்யவும்.");
      return;
    }
    setSubmittedData({ ...formData });
    setIsEditing(false);
  };

  // Edit submitted data
  const handleEdit = () => {
    if (submittedData) {
      setFormData({ ...submittedData });
      setIsEditing(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>சேமிப்பு உர லியாபதிந்தி</Text>

      {submittedData && !isEditing ? (
        <View style={styles.submittedCard}>
          <Text style={styles.submittedText}>பெயர்: {submittedData.name}</Text>
          <Text style={styles.submittedText}>தொலைபேசி எண்: {submittedData.phone}</Text>
          <Text style={styles.submittedText}>முகவரி: {submittedData.address}</Text>
          <TouchableOpacity style={styles.editBtn} onPress={handleEdit}>
            <Text style={styles.editText}>தொகுப்பை மாற்று</Text>
          </TouchableOpacity>

          {/* Compost Details Section */}
          <View style={{ marginTop: 20 }}>
            <Text style={[styles.title, { fontSize: 18, marginBottom: 10 }]}>
              உர வகை மற்றும் சேகரிப்பு விபரங்கள்
            </Text>
            <TextInput
              style={styles.input}
              placeholder="உர வகை"
              value={formData.compostType}
              onChangeText={(text) => handleChange("compostType", text)}
            />
            <TextInput
              style={styles.input}
              placeholder="எடை (8kg மேல்)"
              keyboardType="numeric"
              value={formData.weight}
              onChangeText={(text) => handleChange("weight", text)}
            />
            <TextInput
              style={styles.input}
              placeholder="சேகரிப்பு தேதி"
              value={formData.collectionDate}
              onChangeText={(text) => handleChange("collectionDate", text)}
            />

            {/* Submit Button for Compost Details */}
            <TouchableOpacity
              style={[styles.submitBtn, { marginTop: 10 }]}
              onPress={async () => {
                try {
                  const response = await fetch(serverURL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      name: formData.name,
                      phone: formData.phone,
                      address: formData.address,
                      compostType: formData.compostType,
                      weight: formData.weight,
                      collectionDate: formData.collectionDate,
                    }),
                  });

                  const data = await response.json();

                  if (response.ok) {
                    alert("✅ உர விவரங்கள் அனுப்பப்பட்டது!");
                    setFormData({
                      name: "",
                      phone: "",
                      address: "",
                      compostType: "",
                      weight: "",
                      collectionDate: "",
                    });
                    setSubmittedData(null);
                  } else {
                    alert(data.message || "உர விவரங்கள் அனுப்ப முடியவில்லை");
                  }
                } catch (error) {
                  console.error('Send compost error:', error);
                  alert('சேவை அல்லது இணைய பிழை ஏற்பட்டுள்ளது');
                }
              }}
            >
              <Text style={styles.submitText}>உர விவரங்களை அனுப்பு</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="பெயர்"
            value={formData.name}
            onChangeText={(text) => handleChange("name", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="தொலைபேசி எண்"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(text) => handleChange("phone", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="முகவரி"
            value={formData.address}
            onChangeText={(text) => handleChange("address", text)}
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>அனுப்பு</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  submitBtn: {
    backgroundColor: "green",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  submitText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  submittedCard: {
    padding: 20,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    marginBottom: 20,
  },
  submittedText: { fontSize: 16, marginBottom: 10 },
  editBtn: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  editText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
