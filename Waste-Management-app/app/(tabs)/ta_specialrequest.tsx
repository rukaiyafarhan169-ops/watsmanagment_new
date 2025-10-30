import React, { useState } from "react"; 
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import DateTimePicker from "@react-native-community/datetimepicker";

const windowHeight = Dimensions.get("window").height;

export default function SpecialRequestTamil() {
  const [specialRequest, setSpecialRequest] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const validateAndSubmit = async () => {
    if (!specialRequest.trim())
      return alert("தயவுசெய்து உங்கள் சிறப்பு கோரிக்கையை குறிப்பிடவும்");
    if (!address.trim())
      return alert("தயவுசெய்து உங்கள் முகவரியை உள்ளிடவும்");
    if (!phone.trim())
      return alert("தயவுசெய்து உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்");
    if (!date || !time)
      return alert("தயவுசெய்து சேகரிக்கும் தேதி மற்றும் நேரத்தைத் தேர்வு செய்யவும்");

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
        Alert.alert("வெற்றி", "✅ உங்கள் சிறப்பு கோரிக்கை அனுப்பப்பட்டுள்ளது. நன்றி!");
        setSpecialRequest("");
        setAddress("");
        setPhone("");
        setDate(null);
        setTime(null);
      } else {
        Alert.alert("பிழை", data.message || "கோரிக்கையை அனுப்ப முடியவில்லை");
      }
    } catch (error) {
      Alert.alert("பிழை", "பிணையப் பிழை அல்லது சர்வர் கிடைக்கவில்லை");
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
            <Text style={styles.title}>சிறப்பு கோரிக்கை</Text>

            {/* Special Request */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>சிறப்பு கோரிக்கை</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="உங்கள் கோரிக்கையை தெளிவாக குறிப்பிடவும் (எ.கா: திருமணத்திற்கு பிந்தைய கூடுதல் குப்பை சேகரிப்பு)"
                value={specialRequest}
                onChangeText={setSpecialRequest}
                multiline
              />
            </View>

            {/* Address */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>முகவரி</Text>
              <TextInput
                style={styles.input}
                placeholder="சேவையை பெறும் முகவரியை உள்ளிடவும்"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            {/* Phone */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>தொலைபேசி எண்</Text>
              <TextInput
                style={styles.input}
                placeholder="உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* Date Picker */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>சேகரிக்கும் தேதி</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={{ color: date ? "#000" : "#888" }}>
                  {date ? date.toDateString() : "தேதியைத் தேர்வு செய்யவும்"}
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
              <Text style={styles.label}>சேகரிக்கும் நேரம்</Text>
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
                    : "நேரத்தைத் தேர்வு செய்யவும்"}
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

            {/* Submit */}
            <TouchableOpacity
              style={[styles.submitButton, submitting && styles.buttonDisabled]}
              onPress={validateAndSubmit}
              disabled={submitting}
            >
              <Text style={styles.submitButtonText}>
                {submitting ? "அனுப்பப்படுகிறது..." : "கோரிக்கையை அனுப்பவும்"}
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
