import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isValidEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleLogin = async () => {
    setErrorMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter your email");
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMessage("Please enter a valid email");
      return;
    }

    if (!password) {
      setErrorMessage("Please enter your password");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://192.168.1.137:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok || data.success) {

        // Save logged-in user's information
        const loggedInUser = data.user || {
          name: data.name,
          email: data.email || email.trim(),
          phone: data.phone || "",
        };

        await AsyncStorage.setItem(
          "loggedInUser",
          JSON.stringify(loggedInUser)
        );

        if (Platform.OS === "web") {
          window.alert(
            "Login Successful 🎉\nWelcome back to SafarSaathi!"
          );
        } else {
          Alert.alert(
            "Login Successful 🎉",
            "Welcome back to SafarSaathi!",
            [{ text: "Continue" }]
          );
        }

        // Force swap on all platforms after a tiny delay
        setTimeout(() => {
          router.replace("/(tabs)");
        }, 300);

      } else {
        setErrorMessage(
          data.message || "Invalid credentials."
        );
      }

    } catch (error) {
      console.log("Login error:", error);

      setErrorMessage(
        "Could not connect to the server. Please try again later."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === "ios" ? "padding" : undefined
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* LOGO */}

        <View style={styles.logoContainer}>
          <Text style={styles.logoIcon}>✈️</Text>

          <Text style={styles.logoText}>
            SafarSaathi
          </Text>
        </View>

        {/* TITLE */}

        <Text style={styles.title}>
          Welcome Back
        </Text>

        <Text style={styles.subtitle}>
          Login to continue your journey
        </Text>

        {/* LOGIN CARD */}

        <View style={styles.card}>

          <Text style={styles.label}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>
            Password
          </Text>

          <View style={styles.passwordContainer}>

            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <TouchableOpacity
              onPress={() =>
                setShowPassword(!showPassword)
              }
              style={styles.eyeIcon}
            >
              <Ionicons
                name={
                  showPassword
                    ? "eye-off"
                    : "eye"
                }
                size={20}
                color="#6B7280"
              />
            </TouchableOpacity>

          </View>

          {errorMessage ? (
            <Text
              style={{
                color: "red",
                textAlign: "center",
                marginBottom: 10,
              }}
            >
              {errorMessage}
            </Text>
          ) : null}

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <Text style={styles.loginText}>
                Logging in...
              </Text>
            ) : (
              <Text style={styles.loginText}>
                Login
              </Text>
            )}
          </TouchableOpacity>

          <View style={styles.signupRow}>

            <Text style={styles.signupQuestion}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() =>
                router.push("/signup")
              }
              activeOpacity={0.6}
            >
              <Text style={styles.signupText}>
                Sign Up
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },

  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 25,
  },

  logoIcon: {
    fontSize: 48,
    marginBottom: 8,
  },

  logoText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#123B6D",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#172033",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 7,
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#172033",
    marginBottom: 8,
    marginTop: 8,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#172033",
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#F9FAFB",
  },

  passwordInput: {
    flex: 1,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#172033",
    height: "100%",
  },

  eyeIcon: {
    paddingHorizontal: 14,
    justifyContent: "center",
    height: "100%",
  },

  loginButton: {
    height: 52,
    backgroundColor: "#123B6D",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 15,
  },

  loginText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },

  signupQuestion: {
    color: "#6B7280",
    fontSize: 14,
  },

  signupText: {
    color: "#123B6D",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 5,
  },
});