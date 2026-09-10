import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";


export default function BookingConfirmationScreen() {

  const params = useLocalSearchParams();

  const name = params.name || "";
  const email = params.email || "";
  const phone = params.phone || "";

  const airline = params.airline || "";
  const flightNumber = params.flightNumber || "";

  const from = params.from || "";
  const to = params.to || "";

  const price = params.price || "0";


  return (

    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          Booking Confirmation
        </Text>

        <Text style={styles.headerSubtitle}>
          Your journey is confirmed
        </Text>

      </View>


      <ScrollView
        contentContainerStyle={styles.content}
      >

        {/* ================= SUCCESS ================= */}

        <View style={styles.successCard}>

          <Text style={styles.successIcon}>
            ✓
          </Text>

          <Text style={styles.successTitle}>
            Booking Confirmed!
          </Text>

          <Text style={styles.successMessage}>
            Your flight booking has been saved successfully.
          </Text>

        </View>


        {/* ================= FLIGHT ================= */}

        <Text style={styles.sectionTitle}>
          Flight Details
        </Text>


        <View style={styles.card}>

          <Text style={styles.airline}>
            ✈️ {airline}
          </Text>


          <Text style={styles.flightNumber}>
            {flightNumber}
          </Text>


          <View style={styles.routeRow}>

            <View>

              <Text style={styles.label}>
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

              <Text style={styles.label}>
                To
              </Text>

              <Text style={styles.city}>
                {to}
              </Text>

            </View>

          </View>


          <View style={styles.priceRow}>

            <Text style={styles.priceLabel}>
              Total Price
            </Text>

            <Text style={styles.price}>
              ₹{price}
            </Text>

          </View>

        </View>


        {/* ================= PASSENGER ================= */}

        <Text style={styles.sectionTitle}>
          Passenger Details
        </Text>


        <View style={styles.card}>

          <View style={styles.detailRow}>

            <Text style={styles.detailLabel}>
              Name
            </Text>

            <Text style={styles.detailValue}>
              {name}
            </Text>

          </View>


          <View style={styles.detailRow}>

            <Text style={styles.detailLabel}>
              Email
            </Text>

            <Text style={styles.detailValue}>
              {email}
            </Text>

          </View>


          <View style={styles.detailRow}>

            <Text style={styles.detailLabel}>
              Phone
            </Text>

            <Text style={styles.detailValue}>
              {phone}
            </Text>

          </View>

        </View>


        {/* ================= DONE BUTTON ================= */}

        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => router.replace("/(tabs)")}
        >

          <Text style={styles.doneText}>
            Done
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
    height: 85,

    backgroundColor: "#FFFFFF",

    alignItems: "center",

    justifyContent: "center",

    borderBottomWidth: 1,

    borderBottomColor: "#E5E7EB",
  },


  headerTitle: {
    fontSize: 21,

    fontWeight: "700",

    color: "#123B6D",
  },


  headerSubtitle: {
    fontSize: 13,

    color: "#6B7280",

    marginTop: 4,
  },


  /* ================= CONTENT ================= */

  content: {
    padding: 20,

    paddingBottom: 40,
  },


  /* ================= SUCCESS ================= */

  successCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 25,

    alignItems: "center",

    marginBottom: 25,

    elevation: 2,
  },


  successIcon: {
    width: 60,

    height: 60,

    borderRadius: 30,

    backgroundColor: "#D1FAE5",

    color: "#047857",

    fontSize: 40,

    fontWeight: "700",

    textAlign: "center",

    lineHeight: 58,

    marginBottom: 15,
  },


  successTitle: {
    fontSize: 24,

    fontWeight: "700",

    color: "#123B6D",

    marginBottom: 8,
  },


  successMessage: {
    fontSize: 14,

    color: "#6B7280",

    textAlign: "center",
  },


  /* ================= SECTION ================= */

  sectionTitle: {
    fontSize: 21,

    fontWeight: "700",

    color: "#172033",

    marginBottom: 12,

    marginTop: 5,
  },


  /* ================= CARD ================= */

  card: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 25,

    elevation: 2,
  },


  airline: {
    fontSize: 20,

    fontWeight: "700",

    color: "#172033",
  },


  flightNumber: {
    fontSize: 14,

    color: "#6B7280",

    marginTop: 4,
  },


  /* ================= ROUTE ================= */

  routeRow: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    marginTop: 22,

    marginBottom: 18,
  },


  label: {
    fontSize: 12,

    color: "#9CA3AF",

    marginBottom: 3,
  },


  city: {
    fontSize: 17,

    fontWeight: "700",

    color: "#172033",
  },


  arrow: {
    fontSize: 25,

    color: "#123B6D",
  },


  /* ================= PRICE ================= */

  priceRow: {
    borderTopWidth: 1,

    borderTopColor: "#E5E7EB",

    paddingTop: 15,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },


  priceLabel: {
    fontSize: 14,

    color: "#6B7280",
  },


  price: {
    fontSize: 21,

    fontWeight: "700",

    color: "#123B6D",
  },


  /* ================= PASSENGER ================= */

  detailRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    paddingVertical: 10,

    borderBottomWidth: 1,

    borderBottomColor: "#F1F5F9",
  },


  detailLabel: {
    fontSize: 14,

    color: "#6B7280",
  },


  detailValue: {
    fontSize: 14,

    fontWeight: "600",

    color: "#172033",

    maxWidth: "65%",

    textAlign: "right",
  },


  /* ================= BUTTON ================= */

  doneButton: {
    height: 52,

    backgroundColor: "#123B6D",

    borderRadius: 12,

    alignItems: "center",

    justifyContent: "center",

    marginBottom: 20,
  },


  doneText: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },

});