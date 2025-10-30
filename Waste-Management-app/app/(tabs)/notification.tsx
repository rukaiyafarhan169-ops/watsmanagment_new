import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Alert,
  StyleSheet,
} from "react-native";
import { io } from "socket.io-client";

const socket = io("http://192.168.8.152:3000"); // your backend IP + port

type NotificationType = {
  _id: string;
  title: string;
  message: string;
  town: string;
  createdAt: string;
};

export default function Notification() {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);

  // Load existing notifications
  useEffect(() => {
    fetch("http://192.168.8.152:3000/notifications")
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error("Error loading notifications:", err));
  }, []);

  // Real-time updates
  useEffect(() => {
    socket.on("newNotification", (data: NotificationType) => {
      setNotifications((prev) => [data, ...prev]);
      Alert.alert(data.title, data.message);
    });

    return () => {
      socket.off("newNotification");
    };
  }, []);

  // Add Madawala schedule notification
  useEffect(() => {
    const madawalaNotification: NotificationType = {
      _id: "madawala-001",
      title: "Madawala Area Collection Schedule Changed",
      message:
        "The collection schedule for Madawala area has been changed to Tuesday at 10:00 AM on 29th Oct 2025.",
      town: "Madawala",
      createdAt: new Date().toISOString(),
    };

    setNotifications((prev) => [madawalaNotification, ...prev]);
    Alert.alert(madawalaNotification.title, madawalaNotification.message);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>

      {notifications.length === 0 ? (
        <Text style={styles.noData}>No notifications yet.</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollView}>
          {notifications.map((n) => (
            <View key={n._id} style={styles.card}>
              <Text style={styles.cardTitle}>{n.title}</Text>
              <Text style={styles.cardMessage}>{n.message}</Text>
              <Text style={styles.cardMeta}>
                Town: {n.town} | {new Date(n.createdAt).toLocaleString()}
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E40AF",
    marginBottom: 16,
  },
  noData: {
    color: "#4B5563",
    fontSize: 16,
  },
  scrollView: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: "#2563EB",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },
  cardMessage: {
    fontSize: 14,
    color: "#374151",
    marginTop: 4,
  },
  cardMeta: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 6,
  },
});
