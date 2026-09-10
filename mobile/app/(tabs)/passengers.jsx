import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";


export default function PassengersScreen() {

  /*
    Passenger form data
  */

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  /*
    Get the selected flight information
    from flights.tsx
  */

  const params = useLocalSearchParams();

  const airline = params.airline || "";
  const flightNumber = params.flightNumber || "";
  const from = params.from || "";
  const to = params.to || "";
  const price = params.price || "0";


  /*
    SAVE BOOKING
  */

  const handleContinue = async () => {

    // Check that all fields are filled
    if (!name || !email || !phone) {

      Alert.alert(
        "Missing Information",
        "Please enter your name, email and phone number."
      );

      return;
    }


    try {

      const response = await fetch(
        "http://192.168.1.137:5000/api/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({

            passengerName: name,

            email: email,

            phone: phone,

            airline: airline,

            flightNumber: flightNumber,

            from: from,

            to: to,

            price: Number(price),

          }),
        }
      );

const data = await response.json();

console.log(
  "Backend response:",
  data
);

if (data.success) {

  router.push({
    pathname: "/(tabs)/booking-confirmation",
    params: {
      name: name,
      email: email,
      phone: phone,
      airline: airline,
      flightNumber: flightNumber,
      from: from,
      to: to,
      price: price,
    },
  });

} else {

  Alert.alert(
    "Booking Failed",
    data.message || "Could not save booking."
  );

}



    } catch (error) {

      console.log(
        "Booking error:",
        error
      );


      Alert.alert(
        "Connection Error",
        "Could not connect to backend."
      );

    }

  };


  return (

    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >

          <Text style={styles.backText}>
            ←
          </Text>

        </TouchableOpacity>


        <View>

          <Text style={styles.headerTitle}>
            Passenger Details
          </Text>

          <Text style={styles.headerSubtitle}>
            Enter traveller information
          </Text>

        </View>

      </View>


      <ScrollView
        contentContainerStyle={styles.content}
      >

        {/* ================= SELECTED FLIGHT ================= */}

        <Text style={styles.sectionTitle}>
          Selected Flight
        </Text>


        <View style={styles.flightCard}>

          <Text style={styles.airline}>
            ✈️ {airline}
          </Text>


          <Text style={styles.flightNumber}>
            {flightNumber}
          </Text>


          <View style={styles.routeRow}>

            <View>

              <Text style={styles.timeLocation}>
                From
              </Text>


              <Text style={styles.city}>
                {from}
              </Text>

            </View>


            <Text style={styles.arrow}>
              →
            </Text>


            <View>

              <Text style={styles.timeLocation}>
                To
              </Text>


              <Text style={styles.city}>
                {to}
              </Text>

            </View>

          </View>


          <View style={styles.priceRow}>

            <Text style={styles.priceLabel}>
              Flight Price
            </Text>


            <Text style={styles.price}>
              ₹{price}
            </Text>

          </View>

        </View>


        {/* ================= PASSENGER ================= */}

        <Text style={styles.sectionTitle}>
          Passenger Information
        </Text>


        <View style={styles.formCard}>

          {/* Passenger Name */}

          <Text style={styles.label}>
            Passenger Name
          </Text>


          <TextInput
            style={styles.input}
            placeholder="Enter passenger name"
            placeholderTextColor="#9CA3AF"
            value={name}
            onChangeText={setName}
          />


          {/* Email */}

          <Text style={styles.label}>
            Email
          </Text>


          <TextInput
            style={styles.input}
            placeholder="Enter email address"
            placeholderTextColor="#9CA3AF"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />


          {/* Phone */}

          <Text style={styles.label}>
            Phone Number
          </Text>


          <TextInput
            style={styles.input}
            placeholder="Enter phone number"
            placeholderTextColor="#9CA3AF"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

        </View>


        {/* ================= CONTINUE ================= */}

        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
        >

          <Text style={styles.continueText}>
            Continue
          </Text>

        </TouchableOpacity>


      </ScrollView>

    </View>

  );

}


/* ================================================= */
/*                    STYLES                         */
/* ================================================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },


  /* ================= HEADER ================= */

  header: {
    height: 75,

    backgroundColor: "#FFFFFF",

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 20,

    borderBottomWidth: 1,

    borderBottomColor: "#E5E7EB",
  },


  backButton: {
    width: 40,

    height: 40,

    alignItems: "center",

    justifyContent: "center",

    marginRight: 10,
  },


  backText: {
    fontSize: 30,

    color: "#172033",
  },


  headerTitle: {
    fontSize: 20,

    fontWeight: "700",

    color: "#123B6D",
  },


  headerSubtitle: {
    fontSize: 13,

    color: "#6B7280",

    marginTop: 3,
  },


  /* ================= CONTENT ================= */

  content: {
    padding: 20,

    paddingBottom: 40,
  },


  sectionTitle: {
    fontSize: 21,

    fontWeight: "700",

    color: "#172033",

    marginBottom: 12,

    marginTop: 10,
  },


  /* ================= FLIGHT ================= */

  flightCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 25,

    elevation: 2,
  },


  airline: {
    fontSize: 19,

    fontWeight: "700",

    color: "#172033",
  },


  flightNumber: {
    fontSize: 14,

    color: "#6B7280",

    marginTop: 4,
  },


  routeRow: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    marginTop: 22,

    marginBottom: 18,
  },


  timeLocation: {
    fontSize: 12,

    color: "#9CA3AF",
  },


  city: {
    fontSize: 17,

    fontWeight: "700",

    color: "#172033",

    marginTop: 3,
  },


  arrow: {
    fontSize: 25,

    color: "#123B6D",
  },


  priceRow: {
    borderTopWidth: 1,

    borderTopColor: "#E5E7EB",

    paddingTop: 15,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },


  priceLabel: {
    fontSize: 13,

    color: "#6B7280",
  },


  price: {
    fontSize: 20,

    fontWeight: "700",

    color: "#123B6D",
  },


  /* ================= FORM ================= */

  formCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 20,
  },


  label: {
    fontSize: 14,

    fontWeight: "600",

    color: "#172033",

    marginBottom: 8,

    marginTop: 8,
  },


  input: {
    height: 48,

    borderWidth: 1,

    borderColor: "#D1D5DB",

    borderRadius: 10,

    paddingHorizontal: 14,

    fontSize: 15,

    color: "#172033",

    marginBottom: 10,
  },


  /* ================= BUTTON ================= */

  continueButton: {
    backgroundColor: "#123B6D",

    height: 52,

    borderRadius: 12,

    alignItems: "center",

    justifyContent: "center",

    marginBottom: 20,
  },


  continueText: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },

});