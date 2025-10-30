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

export default function SpecialRequestSinhala() {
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
      return alert("කරුණාකර ඔබගේ විශේෂ ඉල්ලීම සඳහන් කරන්න");
    if (!address.trim()) return alert("කරුණාකර ඔබගේ ලිපිනය ඇතුළත් කරන්න");
    if (!phone.trim()) return alert("කරුණාකර ඔබගේ දුරකථන අංකය ඇතුළත් කරන්න");
    if (!date || !time)
      return alert("කරුණාකර එකතු කිරීමේ දිනය සහ වේලාව තෝරන්න");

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
        Alert.alert("සාර්ථකයි", "✅ ඔබගේ විශේෂ ඉල්ලීම යොමු කරන ලදී. ස්තුතියි!");
        setSpecialRequest("");
        setAddress("");
        setPhone("");
        setDate(null);
        setTime(null);
      } else {
        Alert.alert("දෝෂයක්", data.message || "ඉල්ලීම යොමු කිරීමට අසමත් විය");
      }
    } catch (error) {
      Alert.alert("දෝෂයක්", "ජාල දෝෂයක් හෝ සේවාදායකය ලබාගත නොහැක");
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
            <Text style={styles.title}>විශේෂ ඉල්ලීම</Text>

            {/* Special Request */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>විශේෂ ඉල්ලීම</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="ඔබගේ ඉල්ලීම පැහැදිලිව සඳහන් කරන්න (උදා: විවාහයකට පසු අමතර අපද්‍රව්‍ය එකතු කිරීම)"
                value={specialRequest}
                onChangeText={setSpecialRequest}
                multiline
              />
            </View>

            {/* Address */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>ලිපිනය</Text>
              <TextInput
                style={styles.input}
                placeholder="සේවය ලබාගන්නා ලිපිනය ඇතුළත් කරන්න"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            {/* Phone */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>දුරකථන අංකය</Text>
              <TextInput
                style={styles.input}
                placeholder="ඔබගේ දුරකථන අංකය ඇතුළත් කරන්න"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* Date Picker */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>එකතු කරන දිනය</Text>
              <TouchableOpacity
                style={styles.input}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={{ color: date ? "#000" : "#888" }}>
                  {date ? date.toDateString() : "දිනය තෝරන්න"}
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
              <Text style={styles.label}>එකතු කරන වේලාව</Text>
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
                    : "වේලාව තෝරන්න"}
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
                {submitting ? "යොමු වෙමින්..." : "ඉල්ලීම යොමු කරන්න"}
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
