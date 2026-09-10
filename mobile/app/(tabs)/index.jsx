import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { router } from "expo-router";

import AppDrawer from "../../components/AppDrawer";

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const checkServer = async () => {
  try {
    const response = await fetch(
      "http://192.168.1.137:5000/api/health"
    );

    const data = await response.json();

    setServerMessage(data.message);
  } catch (error) {
    setServerMessage("Could not connect to backend");
  }
};
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ================= HEADER ================= */}

        <View style={styles.header}>

          <View style={styles.logoContainer}>

            <Text style={styles.logoIcon}>
              ✈️
            </Text>

            <Text style={styles.logoText}>
              SafarSaathi
            </Text>

          </View>

          {/* Hamburger button */}

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setDrawerOpen(true)}
          >
            <Text style={styles.menuIcon}>
              ☰
            </Text>
          </TouchableOpacity>

        </View>


        {/* ================= WELCOME ================= */}

        <View style={styles.welcomeSection}>

          <Text style={styles.greeting}>
            Good evening, Rani 👋
          </Text>

          <Text style={styles.welcomeText}>
            Ready for your next journey?
          </Text>

        </View>


        {/* ================= FLIGHT SEARCH CARD ================= */}

        <TouchableOpacity
          style={styles.flightCard}
          activeOpacity={0.8}
          onPress={() => router.push("/(tabs)/flights")}
        >

          {/* Card Header */}

          <View style={styles.flightCardHeader}>

            <View style={styles.flightIconContainer}>

              <Text style={styles.flightIcon}>
                ✈️
              </Text>

            </View>

            <View style={styles.flightCardTitleContainer}>

              <Text style={styles.flightCardTitle}>
                Search Flights
              </Text>

              <Text style={styles.flightCardSubtitle}>
                Find a flight for your journey
              </Text>

            </View>

          </View>


          {/* Route */}

          <View style={styles.routeContainer}>

            {/* FROM */}

            <View style={styles.locationContainer}>

              <Text style={styles.locationLabel}>
                FROM
              </Text>

              <Text style={styles.cityName}>
                Ahmedabad
              </Text>

              <Text style={styles.airportCode}>
                AMD
              </Text>

            </View>


            {/* Arrow */}

            <View style={styles.arrowContainer}>

              <Text style={styles.arrow}>
                →
              </Text>

            </View>


            {/* TO */}

            <View style={styles.locationContainer}>

              <Text style={styles.locationLabel}>
                TO
              </Text>

              <Text style={styles.cityName}>
                Delhi
              </Text>

              <Text style={styles.airportCode}>
                DEL
              </Text>

            </View>

          </View>


          {/* Search Button */}

          <View style={styles.searchButton}>

            <Text style={styles.searchButtonText}>
              Search Flights
            </Text>

          </View>

        </TouchableOpacity>
{/* ================= BACKEND TEST ================= */}

<View style={styles.backendTestContainer}>

  <TouchableOpacity
    style={styles.backendButton}
    onPress={checkServer}
  >
    <Text style={styles.backendButtonText}>
      Check Server
    </Text>
  </TouchableOpacity>

  {serverMessage !== "" && (
    <Text style={styles.serverMessage}>
      {serverMessage}
    </Text>
  )}

</View>

        {/* ================= YOUR JOURNEY ================= */}

        <Text style={styles.sectionTitle}>
          Your Journey
        </Text>


        <View style={styles.tripCard}>

          <View style={styles.tripIconContainer}>

            <Text style={styles.tripIcon}>
              🎫
            </Text>

          </View>

          <View style={styles.tripContent}>

            <Text style={styles.tripTitle}>
              No upcoming trips
            </Text>

            <Text style={styles.tripDescription}>
              Book your first journey with SafarSaathi.
            </Text>

          </View>

        </View>


        {/* ================= TRAVEL READINESS ================= */}

        <Text style={styles.sectionTitle}>
          Travel Readiness
        </Text>


        <View style={styles.readinessCard}>

          {/* Profile */}

          <View style={styles.readinessRow}>

            <View style={styles.checkCircle}>

              <Text style={styles.checkText}>
                ✓
              </Text>

            </View>

            <Text style={styles.readinessText}>
              Profile ready
            </Text>

          </View>


          {/* Passenger */}

          <View style={styles.readinessRow}>

            <View style={styles.checkCircle}>

              <Text style={styles.checkText}>
                ✓
              </Text>

            </View>

            <Text style={styles.readinessText}>
              Passenger details
            </Text>

          </View>


          {/* Booking */}

          <View style={styles.readinessRow}>

            <View style={styles.emptyCircle}>

              <Text style={styles.emptyCircleText}>
                ○
              </Text>

            </View>

            <Text style={styles.readinessText}>
              First booking
            </Text>

          </View>


          {/* Progress */}

          <View style={styles.progressBackground}>

            <View style={styles.progressFill} />

          </View>

          <Text style={styles.progressText}>
            67% Ready
          </Text>

        </View>


        {/* ================= TRAVEL TIP ================= */}

        <Text style={styles.sectionTitle}>
          💡 Travel Tip
        </Text>


        <View style={styles.tipCard}>

          <Text style={styles.tipTitle}>
            Before you leave
          </Text>

          <Text style={styles.tipText}>
            Keep your ID and booking details ready
            before leaving for the airport.
          </Text>

        </View>


        {/* ================= QUICK FEATURES ================= */}

        <Text style={styles.sectionTitle}>
          Quick Access
        </Text>


        <View style={styles.quickContainer}>

          {/* My Trips */}

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push("/(tabs)/trips")}
          >

            <Text style={styles.quickIcon}>
              🎫
            </Text>

            <Text style={styles.quickTitle}>
              My Trips
            </Text>

          </TouchableOpacity>


          {/* Passengers */}

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push("/(tabs)/passengers")}
          >

            <Text style={styles.quickIcon}>
              👥
            </Text>

            <Text style={styles.quickTitle}>
              Passengers
            </Text>

          </TouchableOpacity>


          {/* Profile */}

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push("/(tabs)/profile")}
          >

            <Text style={styles.quickIcon}>
              👤
            </Text>

            <Text style={styles.quickTitle}>
              Profile
            </Text>

          </TouchableOpacity>

        </View>


        {/* Bottom space */}

        <View style={styles.bottomSpace} />

      </ScrollView>


      {/* ================= DRAWER ================= */}

      <AppDrawer
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

    </SafeAreaView>
  );
}


/* ================================================= */
/*                     STYLES                        */
/* ================================================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },

  scrollContent: {
    paddingBottom: 30,
  },


  /* ================= HEADER ================= */

  header: {
    height: 70,
    paddingHorizontal: 20,

    backgroundColor: "#FFFFFF",

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F3",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoIcon: {
    fontSize: 25,
    marginRight: 8,
  },

  logoText: {
    fontSize: 21,
    fontWeight: "700",
    color: "#123B6D",
  },

  menuButton: {
    width: 45,
    height: 45,

    alignItems: "center",
    justifyContent: "center",
  },

  menuIcon: {
    fontSize: 28,
    color: "#172033",
  },


  /* ================= WELCOME ================= */

  welcomeSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 20,
  },

  greeting: {
    fontSize: 25,
    fontWeight: "700",
    color: "#172033",
  },

  welcomeText: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 7,
  },


  /* ================= FLIGHT CARD ================= */

  flightCard: {
    marginHorizontal: 20,

    padding: 18,

    backgroundColor: "#FFFFFF",

    borderRadius: 20,

    elevation: 4,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,

    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  flightCardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  flightIconContainer: {
    width: 55,
    height: 55,

    borderRadius: 28,

    backgroundColor: "#EEF4FB",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 13,
  },

  flightIcon: {
    fontSize: 30,
  },

  flightCardTitleContainer: {
    flex: 1,
  },

  flightCardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#123B6D",
  },

  flightCardSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },


  /* ================= ROUTE ================= */

  routeContainer: {
    marginTop: 20,

    padding: 16,

    backgroundColor: "#F7F9FC",

    borderRadius: 15,

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",
  },

  locationContainer: {
    flex: 1,
  },

  locationLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9CA3AF",
    marginBottom: 4,
  },

  cityName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#172033",
  },

  airportCode: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },

  arrowContainer: {
    paddingHorizontal: 12,
  },

  arrow: {
    fontSize: 25,
    color: "#123B6D",
  },


  /* ================= SEARCH BUTTON ================= */

  searchButton: {
    marginTop: 15,

    paddingVertical: 15,

    borderRadius: 12,

    backgroundColor: "#123B6D",

    alignItems: "center",
  },

  searchButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },


  /* ================= SECTION ================= */

  sectionTitle: {
    marginHorizontal: 20,

    marginTop: 28,
    marginBottom: 12,

    fontSize: 19,
    fontWeight: "700",

    color: "#172033",
  },


  /* ================= TRIP ================= */

  tripCard: {
    marginHorizontal: 20,

    padding: 17,

    borderRadius: 16,

    backgroundColor: "#FFFFFF",

    flexDirection: "row",

    alignItems: "center",
  },

  tripIconContainer: {
    width: 50,
    height: 50,

    borderRadius: 25,

    backgroundColor: "#EEF4FB",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 14,
  },

  tripIcon: {
    fontSize: 25,
  },

  tripContent: {
    flex: 1,
  },

  tripTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#172033",
  },

  tripDescription: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
    lineHeight: 19,
  },


  /* ================= READINESS ================= */

  readinessCard: {
    marginHorizontal: 20,

    padding: 18,

    borderRadius: 16,

    backgroundColor: "#FFFFFF",
  },

  readinessRow: {
    flexDirection: "row",
    alignItems: "center",

    marginBottom: 13,
  },

  checkCircle: {
    width: 28,
    height: 28,

    borderRadius: 14,

    backgroundColor: "#DCFCE7",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  checkText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16A34A",
  },

  emptyCircle: {
    width: 28,
    height: 28,

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  emptyCircleText: {
    fontSize: 22,
    color: "#9CA3AF",
  },

  readinessText: {
    fontSize: 15,
    color: "#172033",
  },

  progressBackground: {
    height: 8,

    backgroundColor: "#E5E7EB",

    borderRadius: 10,

    marginTop: 3,

    overflow: "hidden",
  },

  progressFill: {
    width: "67%",

    height: 8,

    backgroundColor: "#22C55E",

    borderRadius: 10,
  },

  progressText: {
    fontSize: 14,

    fontWeight: "700",

    color: "#16A34A",

    marginTop: 8,
  },


  /* ================= TRAVEL TIP ================= */

  tipCard: {
    marginHorizontal: 20,

    padding: 18,

    borderRadius: 16,

    backgroundColor: "#FFF8E7",
  },

  tipTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#172033",
    marginBottom: 6,
  },

  tipText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#4B5563",
  },


  /* ================= QUICK ACCESS ================= */

  quickContainer: {
    marginHorizontal: 20,

    flexDirection: "row",

    justifyContent: "space-between",
  },

  quickCard: {
    width: "31%",

    backgroundColor: "#FFFFFF",

    borderRadius: 15,

    paddingVertical: 18,

    alignItems: "center",
  },

  quickIcon: {
    fontSize: 25,
  },

  quickTitle: {
    fontSize: 12,

    fontWeight: "600",

    color: "#172033",

    marginTop: 8,
  },

  bottomSpace: {
    height: 20,
  },


  backendTestContainer: {
  marginHorizontal: 20,
  marginTop: 20,
  alignItems: "center",
},

backendButton: {
  width: "100%",
  backgroundColor: "#123B6D",
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: "center",
},

backendButtonText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},

serverMessage: {
  marginTop: 12,
  fontSize: 14,
  fontWeight: "600",
  color: "#16A34A",
  textAlign: "center",
},

});