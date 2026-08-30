import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function TripsScreen() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ========================================
  // GET BOOKINGS FROM BACKEND
  // ========================================

  const fetchBookings = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings"
      );

      const data = await response.json();

      console.log("Bookings from backend:", data);

      if (data.success) {
        setBookings(data.bookings || []);
      } else {
        Alert.alert(
          "Error",
          data.message || "Could not load bookings."
        );
      }
    } catch (error) {
      console.log("Fetch bookings error:", error);

      Alert.alert(
        "Connection Error",
        "Could not connect to backend."
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // LOAD BOOKINGS WHEN SCREEN OPENS
  // ========================================

  useEffect(() => {
    fetchBookings();
  }, []);

  // ========================================
  // LOADING SCREEN
  // ========================================

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#123B6D"
        />

        <Text style={styles.loadingText}>
          Loading your trips...
        </Text>
      </View>
    );
  }

  // ========================================
  // MAIN SCREEN
  // ========================================

  return (
    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          My Trips
        </Text>

        <Text style={styles.headerSubtitle}>
          Your booked journeys
        </Text>

      </View>


      <ScrollView
        contentContainerStyle={styles.content}
      >

        {/* ================= TITLE ================= */}

        <Text style={styles.sectionTitle}>
          Your Bookings
        </Text>


        {/* ================= NO BOOKINGS ================= */}

        {bookings.length === 0 ? (

          <View style={styles.emptyCard}>

            <Text style={styles.emptyIcon}>
              ✈️
            </Text>

            <Text style={styles.emptyTitle}>
              No bookings yet
            </Text>

            <Text style={styles.emptyText}>
              Your booked flights will appear here.
            </Text>

          </View>

        ) : (

          /* ================= BOOKINGS ================= */

          bookings.map((booking) => (

            <View
              key={booking._id}
              style={styles.bookingCard}
            >

              {/* ================= AIRLINE ================= */}

              <View style={styles.airlineRow}>

                <View>

                  <Text style={styles.airline}>
                    ✈️ {booking.airline}
                  </Text>

                  <Text style={styles.flightNumber}>
                    {booking.flightNumber}
                  </Text>

                </View>


                <View style={styles.bookedBadge}>

                  <Text style={styles.bookedText}>
                    BOOKED
                  </Text>

                </View>

              </View>


              {/* ================= ROUTE ================= */}

              <View style={styles.routeRow}>

                <View>

                  <Text style={styles.label}>
                    FROM
                  </Text>

                  <Text style={styles.city}>
                    {booking.from}
                  </Text>

                </View>


                <Text style={styles.arrow}>
                  →
                </Text>


                <View>

                  <Text style={styles.label}>
                    TO
                  </Text>

                  <Text style={styles.city}>
                    {booking.to}
                  </Text>

                </View>

              </View>


              {/* ================= DIVIDER ================= */}

              <View style={styles.divider} />


              {/* ================= PASSENGER ================= */}

              <View style={styles.infoRow}>

                <Text style={styles.infoLabel}>
                  Passenger
                </Text>

                <Text style={styles.infoValue}>
                  {booking.passengerName}
                </Text>

              </View>


              {/* ================= EMAIL ================= */}

              <View style={styles.infoRow}>

                <Text style={styles.infoLabel}>
                  Email
                </Text>

                <Text style={styles.infoValue}>
                  {booking.email}
                </Text>

              </View>


              {/* ================= PHONE ================= */}

              <View style={styles.infoRow}>

                <Text style={styles.infoLabel}>
                  Phone
                </Text>

                <Text style={styles.infoValue}>
                  {booking.phone}
                </Text>

              </View>


              {/* ================= PRICE ================= */}

              <View style={styles.priceRow}>

                <Text style={styles.priceLabel}>
                  Flight Price
                </Text>

                <Text style={styles.price}>
                  ₹{booking.price}
                </Text>

              </View>

            </View>

          ))

        )}


        {/* ================= REFRESH ================= */}

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={() => {

            setLoading(true);

            fetchBookings();

          }}
        >

          <Text style={styles.refreshText}>
            Refresh Trips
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


  /* ================= LOADING ================= */

  loadingContainer: {
    flex: 1,

    backgroundColor: "#F7F9FC",

    alignItems: "center",

    justifyContent: "center",
  },


  loadingText: {
    marginTop: 12,

    fontSize: 15,

    color: "#6B7280",
  },


  /* ================= HEADER ================= */

  header: {
    backgroundColor: "#FFFFFF",

    paddingHorizontal: 20,

    paddingTop: 20,

    paddingBottom: 18,

    borderBottomWidth: 1,

    borderBottomColor: "#E5E7EB",
  },


  headerTitle: {
    fontSize: 25,

    fontWeight: "700",

    color: "#123B6D",
  },


  headerSubtitle: {
    fontSize: 14,

    color: "#6B7280",

    marginTop: 4,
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

    marginBottom: 15,
  },


  /* ================= EMPTY ================= */

  emptyCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 30,

    alignItems: "center",

    marginBottom: 20,
  },


  emptyIcon: {
    fontSize: 42,

    marginBottom: 12,
  },


  emptyTitle: {
    fontSize: 18,

    fontWeight: "700",

    color: "#172033",
  },


  emptyText: {
    fontSize: 14,

    color: "#6B7280",

    marginTop: 6,

    textAlign: "center",
  },


  /* ================= BOOKING CARD ================= */

  bookingCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 18,

    elevation: 2,
  },


  airlineRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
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


  bookedBadge: {
    backgroundColor: "#E8F5E9",

    paddingHorizontal: 10,

    paddingVertical: 6,

    borderRadius: 8,
  },


  bookedText: {
    fontSize: 11,

    fontWeight: "700",

    color: "#15803D",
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
    fontSize: 11,

    color: "#9CA3AF",

    fontWeight: "600",
  },


  city: {
    fontSize: 17,

    fontWeight: "700",

    color: "#172033",

    marginTop: 4,
  },


  arrow: {
    fontSize: 25,

    color: "#123B6D",
  },


  /* ================= DIVIDER ================= */

  divider: {
    height: 1,

    backgroundColor: "#E5E7EB",

    marginBottom: 15,
  },


  /* ================= INFORMATION ================= */

  infoRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: 10,
  },


  infoLabel: {
    fontSize: 13,

    color: "#6B7280",
  },


  infoValue: {
    fontSize: 14,

    fontWeight: "600",

    color: "#172033",

    maxWidth: "65%",

    textAlign: "right",
  },


  /* ================= PRICE ================= */

  priceRow: {
    borderTopWidth: 1,

    borderTopColor: "#E5E7EB",

    paddingTop: 15,

    marginTop: 5,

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


  /* ================= REFRESH ================= */

  refreshButton: {
    backgroundColor: "#123B6D",

    height: 50,

    borderRadius: 12,

    alignItems: "center",

    justifyContent: "center",

    marginTop: 5,

    marginBottom: 20,
  },


  refreshText: {
    color: "#FFFFFF",

    fontSize: 15,

    fontWeight: "700",
  },

});