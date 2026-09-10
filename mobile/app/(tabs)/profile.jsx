import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";



export default function Profile() {
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(
        "loggedInUser"
      );

      if (storedUser) {
        const user = JSON.parse(storedUser);

        setName(user.name || "");
        setEmail(user.email || "");
        setPhone(user.phone || "");
      } else {
        setName("User");
        setEmail("");
        setPhone("");
      }
    } catch (error) {
      console.log("Load profile error:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    try {
      const updatedUser = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
      };

      await AsyncStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

      setName(updatedUser.name || "");
      setEmail(updatedUser.email || "");
      setPhone(updatedUser.phone || "");

      setEditing(false);

      Alert.alert(
        "Profile Updated",
        "Your profile has been updated successfully."
      );
    } catch (error) {
      console.log("Save profile error:", error);

      Alert.alert(
        "Error",
        "Unable to save profile changes."
      );
    }
  };

  const handleEditPress = () => {
    if (editing) {
      saveProfile();
    } else {
      setEditing(true);
    }
  };

  const handleLogout = async () => {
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
          onPress: async () => {
            try {
              await AsyncStorage.removeItem("loggedInUser");

              router.replace("/login");
            } catch (error) {
              console.log("Logout error:", error);

              router.replace("/login");
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#416BA5"
        />

        <Text style={styles.loadingText}>
          Loading profile...
        </Text>
      </SafeAreaView>
    );
  }

  const firstLetter =
    name.trim().length > 0
      ? name.trim().charAt(0).toUpperCase()
      : "U";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.title}>
              My Profile
            </Text>

            <Text style={styles.subtitle}>
              Manage your SafarSaathi account
            </Text>
          </View>

          <Pressable
            style={styles.editButton}
            onPress={handleEditPress}
          >
            <Text style={styles.editIcon}>
              {editing ? "✓" : "✎"}
            </Text>

            <Text style={styles.editText}>
              {editing ? "Save" : "Edit"}
            </Text>
          </Pressable>
        </View>

        {/* PROFILE CARD */}

        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {firstLetter}
              </Text>
            </View>

            <View style={styles.cameraButton}>
              <Text style={styles.cameraIcon}>
                📷
              </Text>
            </View>
          </View>

          <View style={styles.profileMain}>
            <Text style={styles.profileName}>
              {name || "User"}
            </Text>

            <Text style={styles.profileEmail}>
              {email || "No email available"}
            </Text>

            <View style={styles.memberBadge}>
              <Text style={styles.memberBadgeText}>
                ✈️ SafarSaathi Traveller
              </Text>
            </View>
          </View>
        </View>

        {/* PERSONAL INFORMATION */}

        <Text style={styles.sectionTitle}>
          Personal Information
        </Text>

        <View style={styles.infoCard}>
          {/* NAME */}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              FULL NAME
            </Text>

            {editing ? (
              <TextInput
                value={name}
                onChangeText={setName}
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#9AA1AE"
              />
            ) : (
              <View style={styles.valueRow}>
                <Text style={styles.valueIcon}>
                  👤
                </Text>

                <Text style={styles.valueText}>
                  {name || "Not available"}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.divider} />

          {/* EMAIL */}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              EMAIL ADDRESS
            </Text>

            {editing ? (
              <TextInput
                value={email}
                onChangeText={setEmail}
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#9AA1AE"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            ) : (
              <View style={styles.valueRow}>
                <Text style={styles.valueIcon}>
                  📧
                </Text>

                <Text style={styles.valueText}>
                  {email || "Not available"}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.divider} />

          {/* PHONE */}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              PHONE NUMBER
            </Text>

            {editing ? (
              <TextInput
                value={phone}
                onChangeText={setPhone}
                style={styles.input}
                placeholder="Enter your phone number"
                placeholderTextColor="#9AA1AE"
                keyboardType="phone-pad"
              />
            ) : (
              <View style={styles.valueRow}>
                <Text style={styles.valueIcon}>
                  📱
                </Text>

                <Text style={styles.valueText}>
                  {phone || "Not available"}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* TRAVEL STATISTICS */}

        <Text style={styles.sectionTitle}>
          Travel Statistics
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Text style={styles.statIcon}>✈️</Text>
            </View>

            <Text style={styles.statNumber}>0</Text>

            <Text style={styles.statLabel}>
              Trips
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Text style={styles.statIcon}>👥</Text>
            </View>

            <Text style={styles.statNumber}>0</Text>

            <Text style={styles.statLabel}>
              Passengers
            </Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIconBox}>
              <Text style={styles.statIcon}>📄</Text>
            </View>

            <Text style={styles.statNumber}>0</Text>

            <Text style={styles.statLabel}>
              Documents
            </Text>
          </View>
        </View>

        {/* ACCOUNT */}

        <Text style={styles.sectionTitle}>
          Account
        </Text>

        <View style={styles.optionsCard}>
          {/* TRIPS */}

          <Pressable
            style={styles.option}
            onPress={() =>
              router.push("/(tabs)/trips")
            }
          >
            <View style={styles.optionIconBox}>
              <Text style={styles.optionIcon}>
                ✈️
              </Text>
            </View>

            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>
                My Trips
              </Text>

              <Text style={styles.optionSubtitle}>
                View your bookings and trips
              </Text>
            </View>

            <Text style={styles.optionArrow}>
              ›
            </Text>
          </Pressable>

          <View style={styles.optionDivider} />

          {/* PASSENGERS */}

          <Pressable
            style={styles.option}
            onPress={() =>
              router.push("/(tabs)/passengers")
            }
          >
            <View style={styles.optionIconBox}>
              <Text style={styles.optionIcon}>
                👥
              </Text>
            </View>

            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>
                Passengers
              </Text>

              <Text style={styles.optionSubtitle}>
                Manage passenger information
              </Text>
            </View>

            <Text style={styles.optionArrow}>
              ›
            </Text>
          </Pressable>

          <View style={styles.optionDivider} />

          {/* DOCUMENTS */}

          <Pressable
            style={styles.option}
            onPress={() =>
              router.push("/(tabs)/documents")
            }
          >
            <View style={styles.optionIconBox}>
              <Text style={styles.optionIcon}>
                📄
              </Text>
            </View>

            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>
                Documents
              </Text>

              <Text style={styles.optionSubtitle}>
                Manage your travel documents
              </Text>
            </View>

            <Text style={styles.optionArrow}>
              ›
            </Text>
          </Pressable>

          <View style={styles.optionDivider} />

          {/* SETTINGS */}

          <Pressable
            style={styles.option}
            onPress={() => {
              Alert.alert(
                "Settings",
                "Settings feature will be available soon."
              );
            }}
          >
            <View style={styles.optionIconBox}>
              <Text style={styles.optionIcon}>
                ⚙️
              </Text>
            </View>

            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>
                Settings
              </Text>

              <Text style={styles.optionSubtitle}>
                App preferences and settings
              </Text>
            </View>

            <Text style={styles.optionArrow}>
              ›
            </Text>
          </Pressable>
        </View>

        {/* LOGOUT */}

        <Pressable
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutIcon}>
            🚪
          </Text>

          <Text style={styles.logoutText}>
            Logout
          </Text>
        </Pressable>

        <Text style={styles.version}>
          SafarSaathi v1.0.0
        </Text>

        <Text style={styles.footer}>
          Travel smarter • Travel safer • Travel together
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    alignItems: "center",
    justifyContent: "center",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: "#737B89",
  },

  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 45,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#172033",
  },

  subtitle: {
    fontSize: 13,
    color: "#737B89",
    marginTop: 4,
  },

  editButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE3ED",
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },

  editIcon: {
    fontSize: 16,
    color: "#416BA5",
    marginRight: 6,
  },

  editText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#416BA5",
  },

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  avatarContainer: {
    position: "relative",
    marginRight: 15,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "#E6EFFB",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#C8D9EF",
  },

  avatarText: {
    fontSize: 32,
    fontWeight: "900",
    color: "#416BA5",
  },

  cameraButton: {
    position: "absolute",
    right: -3,
    bottom: -2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#416BA5",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  cameraIcon: {
    fontSize: 13,
  },

  profileMain: {
    flex: 1,
  },

  profileName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
  },

  profileEmail: {
    fontSize: 12,
    color: "#737B89",
    marginTop: 4,
  },

  memberBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#EEF4FF",
    borderRadius: 15,
    paddingHorizontal: 9,
    paddingVertical: 5,
    marginTop: 9,
  },

  memberBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#416BA5",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172033",
    marginTop: 25,
    marginBottom: 11,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    paddingHorizontal: 16,
    paddingVertical: 5,
    elevation: 2,
  },

  inputGroup: {
    paddingVertical: 14,
  },

  inputLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#8A92A0",
    letterSpacing: 0.7,
    marginBottom: 8,
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  valueIcon: {
    fontSize: 17,
    width: 31,
  },

  valueText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: "#303949",
  },

  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#DCE3ED",
    borderRadius: 11,
    paddingHorizontal: 12,
    fontSize: 14,
    color: "#172033",
    backgroundColor: "#F9FAFC",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF0F4",
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    width: "31.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    elevation: 2,
  },

  statIconBox: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  statIcon: {
    fontSize: 19,
  },

  statNumber: {
    fontSize: 21,
    fontWeight: "900",
    color: "#172033",
  },

  statLabel: {
    fontSize: 10,
    color: "#737B89",
    marginTop: 2,
  },

  optionsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    paddingHorizontal: 14,
    elevation: 2,
  },

  option: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
  },

  optionIconBox: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#F1F4F8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  optionIcon: {
    fontSize: 19,
  },

  optionTextContainer: {
    flex: 1,
  },

  optionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#172033",
  },

  optionSubtitle: {
    fontSize: 10,
    color: "#737B89",
    marginTop: 3,
  },

  optionArrow: {
    fontSize: 25,
    color: "#9AA1AE",
    marginLeft: 8,
  },

  optionDivider: {
    height: 1,
    backgroundColor: "#EEF0F4",
  },

  logoutButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: "#FFF5F5",
    borderWidth: 1,
    borderColor: "#F4D7D7",
    marginTop: 22,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  logoutIcon: {
    fontSize: 18,
    marginRight: 8,
  },

  logoutText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#C94A4A",
  },

  version: {
    textAlign: "center",
    fontSize: 10,
    color: "#9AA1AE",
    marginTop: 20,
  },

  footer: {
    textAlign: "center",
    fontSize: 10,
    color: "#B0B5BE",
    marginTop: 5,
  },
});