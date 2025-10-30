import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

// Define a type for the compost form data
type CompostFormData = {
  name: string;
  phone: string;
  address: string;
  compostType: string;
  weight: string;
  collectionDate: string;
};

export default function CompostRegister() {
  const [formData, setFormData] = useState<CompostFormData>({
    name: "",
    phone: "",
    address: "",
    compostType: "",
    weight: "",
    collectionDate: "",
  });

  const [submittedData, setSubmittedData] = useState<CompostFormData | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Explicitly type the parameters for handleChange
  const handleChange = (field: keyof CompostFormData, value: string) => {
    setFormData({ ...formData, [field]: value });
  };
  
  const serverURL = 'http://192.168.8.152:3000/submit-compost';

  const handleSubmit = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill all the fields.");
      return;
    }
    setSubmittedData({ ...formData });
    setIsEditing(false);
  };

  const handleEdit = () => {
    if (submittedData) {
      setFormData({ ...submittedData });
      setIsEditing(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Compost Registration</Text>

      {submittedData && !isEditing ? (
        <View style={styles.submittedCard}>
          <Text style={styles.submittedText}>Name: {submittedData.name}</Text>
          <Text style={styles.submittedText}>Phone: {submittedData.phone}</Text>
          <Text style={styles.submittedText}>Address: {submittedData.address}</Text>
          <TouchableOpacity style={styles.editBtn} onPress={handleEdit}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>

          {/* Compost Details Section */}
          <View style={{ marginTop: 20 }}>
            <Text style={[styles.title, { fontSize: 18, marginBottom: 10 }]}>
              Details of Compost and Get Paid
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Compost Type"
              value={formData.compostType}
              onChangeText={(text) => handleChange("compostType", text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Weight (must be more than 8 kg)"
              keyboardType="numeric"
              value={formData.weight}
              onChangeText={(text) => handleChange("weight", text)}
            />
            <TextInput
              style={styles.input}
              placeholder="Date to be Collected"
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
                    body: JSON.stringify(formData),
                  });

                  const data = await response.json();

                  if (response.ok) {
                    alert("✅ Compost details submitted successfully!");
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
                    alert(data.message || "Failed to submit compost details");
                  }
                } catch (error) {
                  console.error('Submit compost error:', error);
                  alert('Network error or server unavailable');
                }
              }}
            >
              <Text style={styles.submitText}>Submit Compost Details</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={formData.name}
            onChangeText={(text) => handleChange("name", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(text) => handleChange("phone", text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Address"
            value={formData.address}
            onChangeText={(text) => handleChange("address", text)}
          />
          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit</Text>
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
    backgroundColor: "#2196F3",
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
    backgroundColor: "#FF9800",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  editText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
});
