import React, { useState, useEffect } from "react"; 
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
  Alert,
  ScrollView,
  Dimensions,
  BackHandler, // ✅ Added BackHandler
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router"; // ✅ Added for navigation

const windowHeight = Dimensions.get("window").height;

export default function SpecialRequest() {
  const router = useRouter(); // ✅ Added
  const [specialRequest, setSpecialRequest] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  // date & time states
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  // ✅ Android back button handler
  useEffect(() => {
    if (Platform.OS === "android") {
      const backAction = () => {
        router.push("/six"); // Navigate to page six
        return true;
      };
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        backAction
      );
      return () => backHandler.remove();
    }
  }, []);

  const validateAndSubmit = async () => {
    if (!specialRequest.trim())
      return alert("Please describe your special request");
    if (!address.trim()) return alert("Please enter your address");
    if (!phone.trim()) return alert("Please enter your phone number");
    if (!date || !time)
      return alert("Please select collection date and time");

    setSubmitting(true);

    const serverURL = "http://192.168.8.152:3000/submit-special";

    try {
      const response = await fetch(serverURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specialRequest,
          address,
          phone,
          collectionDate: date.toDateString(),
          collectionTime: time.toLocaleTimeString(),
        }),
      });

      const data = await response.json();
      console.log("Server response:", data);

      if (response.ok) {
        Alert.alert(
          "Success",
          "✅ Thank you! Your special request was submitted."
        );
        setSpecialRequest("");
        setAddress("");
        setPhone("");
        setDate(null);
        setTime(null);
      } else {
        Alert.alert("Error", data.message || "Failed to submit request");
      }
    } catch (error) {
      Alert.alert("Error", "Network error or server unavailable");
      console.error("Submit special request error:", error);
    }

    setSubmitting(false);
  };

  return (
    <View style={styles.mockupFrame}>
      <View style={styles.phoneWrapper}>
        <LinearGradient
          colors={["#d9d9d9", "#999999", "#4f4f4f"]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.container}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <Text style={styles.topRightText}>Smart Trash</Text>
            <Text style={styles.title}>Special Request</Text>

            {/* Special Request field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Special Request</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe your request clearly (e.g., extra garbage collection after a wedding)"
                value={specialRequest}
                onChangeText={setSpecialRequest}
                multiline
              />
            </View>

            {/* Address field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Address</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter the service address"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            {/* Phone number field */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your contact number"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* Date Picker */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Collection Date</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={{ color: date ? "#000" : "#888" }}>
                  {date ? date.toDateString() : "Select a date"}
                </Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={date || new Date()}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowDatePicker(false);
                    if (selectedDate) setDate(selectedDate);
                  }}
                />
              )}
            </View>

            {/* Time Picker */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Collection Time</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowTimePicker(true)}
              >
                <Text style={{ color: time ? "#000" : "#888" }}>
                  {time
                    ? time.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "Select a time"}
                </Text>
              </TouchableOpacity>
              {showTimePicker && (
                <DateTimePicker
                  value={time || new Date()}
                  mode="time"
                  display="default"
                  onChange={(event, selectedTime) => {
                    setShowTimePicker(false);
                    if (selectedTime) setTime(selectedTime);
                  }}
                />
              )}
            </View>

            {/* Submit button */}
            <TouchableOpacity
              style={[styles.submitButton, submitting && styles.buttonDisabled]}
              onPress={validateAndSubmit}
              disabled={submitting}
            >
              <Text style={styles.submitButtonText}>
                {submitting ? "Submitting..." : "Submit Request"}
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
    backgroundColor: "#fff",
    borderRadius: 50,
    padding: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 20,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  phoneWrapper: {
    height: windowHeight * 0.9,
    borderRadius: 42,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    width: 360,
    height: 720,
    borderRadius: 40,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  scrollContainer: { padding: 20, paddingBottom: 40 },
  topRightText: {
    position: "absolute",
    top: 15,
    right: 20,
    fontSize: 14,
    color: "#000",
    fontWeight: "600",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#222",
    marginTop: 40,
  },
  formGroup: { marginBottom: 20 },
  label: { marginBottom: 8, fontWeight: "600", fontSize: 14, color: "#333" },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#000",
  },
  textArea: { height: 100, textAlignVertical: "top" },
  submitButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonDisabled: { opacity: 0.6 },
  submitButtonText: { color: "white", fontWeight: "700", fontSize: 16 },
});
