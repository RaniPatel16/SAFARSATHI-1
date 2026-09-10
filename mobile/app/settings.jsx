import React, { useState } from "react";
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const showMessage = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const handleNotifications = async (value) => {
    setNotifications(value);

    await AsyncStorage.setItem(
      "notificationsEnabled",
      JSON.stringify(value)
    );
  };

  const handleDarkMode = async (value) => {
    setDarkMode(value);

    await AsyncStorage.setItem(
      "darkModeEnabled",
      JSON.stringify(value)
    );

    showMessage(
      "Dark Mode",
      value
        ? "Dark Mode preference saved."
        : "Light Mode preference saved."
    );
  };

  const handleLanguage = () => {
    showMessage(
      "Language",
      "Language selection will be available here."
    );
  };

  const handlePrivacy = () => {
    showMessage(
      "Privacy",
      "Your personal information is stored securely in the app."
    );
  };

  const handleAbout = () => {
    showMessage(
      "About SafarSaathi",
      "SafarSaathi is a travel and flight booking application."
    );
  };

  const handleLogout = async () => {
    const logout = () => {
      AsyncStorage.removeItem("loggedInUser");
      router.replace("/login");
    };

    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "Are you sure you want to logout?"
      );

      if (confirmed) {
        logout();
      }
    } else {
      Alert.alert(
        "Logout",
        "Are you sure you want to logout?",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Logout",
            style: "destructive",
            onPress: logout,
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#111827"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Settings</Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/(tabs)")}
        >
          <Ionicons
            name="home-outline"
            size={22}
            color="#111827"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* PREFERENCES */}
        <Text style={styles.sectionTitle}>Preferences</Text>

        <View style={styles.card}>
          {/* Notifications */}
          <View style={styles.settingRow}>
            <View style={styles.leftSection}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.settingTitle}>
                  Notifications
                </Text>

                <Text style={styles.settingDescription}>
                  Receive booking and travel updates
                </Text>
              </View>
            </View>

            <Switch
              value={notifications}
              onValueChange={handleNotifications}
            />
          </View>

          <View style={styles.divider} />

          {/* Dark Mode */}
          <View style={styles.settingRow}>
            <View style={styles.leftSection}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="moon-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.settingTitle}>
                  Dark Mode
                </Text>

                <Text style={styles.settingDescription}>
                  Change the appearance of the app
                </Text>
              </View>
            </View>

            <Switch
              value={darkMode}
              onValueChange={handleDarkMode}
            />
          </View>
        </View>

        {/* ACCOUNT */}
        <Text style={styles.sectionTitle}>Account</Text>

        <View style={styles.card}>
          {/* Language */}
          <TouchableOpacity
            style={styles.settingRow}
            onPress={handleLanguage}
          >
            <View style={styles.leftSection}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="language-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.settingTitle}>
                  Language
                </Text>

                <Text style={styles.settingDescription}>
                  English
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#9CA3AF"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Privacy */}
          <TouchableOpacity
            style={styles.settingRow}
            onPress={handlePrivacy}
          >
            <View style={styles.leftSection}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.settingTitle}>
                  Privacy & Security
                </Text>

                <Text style={styles.settingDescription}>
                  Manage your privacy settings
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#9CA3AF"
            />
          </TouchableOpacity>
        </View>

        {/* APP */}
        <Text style={styles.sectionTitle}>App</Text>

        <View style={styles.card}>
          {/* About */}
          <TouchableOpacity
            style={styles.settingRow}
            onPress={handleAbout}
          >
            <View style={styles.leftSection}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="information-circle-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.settingTitle}>
                  About SafarSaathi
                </Text>

                <Text style={styles.settingDescription}>
                  Learn more about the application
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#9CA3AF"
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Version */}
          <View style={styles.settingRow}>
            <View style={styles.leftSection}>
              <View style={styles.iconBox}>
                <Ionicons
                  name="phone-portrait-outline"
                  size={22}
                  color="#2563EB"
                />
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.settingTitle}>
                  App Version
                </Text>

                <Text style={styles.settingDescription}>
                  Version 1.0.0
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* LOGOUT */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Ionicons
            name="log-out-outline"
            size={22}
            color="#DC2626"
          />

          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          SafarSaathi
        </Text>

        <Text style={styles.footerVersion}>
          Your travel companion
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  header: {
    height: 70,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  headerSpace: {
    width: 42,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
    marginTop: 10,
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 2,
  },

  settingRow: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  textContainer: {
    flex: 1,
  },

  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },

  settingDescription: {
    fontSize: 13,
    color: "#6B7280",
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
  },

  logoutButton: {
    height: 56,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 4,
  },

  logoutText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#DC2626",
  },

  footerText: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "700",
    color: "#9CA3AF",
    marginTop: 28,
  },

  footerVersion: {
    textAlign: "center",
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },
});