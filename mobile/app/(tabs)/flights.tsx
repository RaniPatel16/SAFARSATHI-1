import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import { router } from "expo-router";


/*
  This is the address of our backend.

  For now we are testing on the computer/browser,
  so localhost is correct.

  Later, when we test on your physical phone,
  we will change this to your computer's IP address.
*/
const API_URL = "http://localhost:5000";


/*
  This describes one flight.

  TypeScript uses this to understand
  what information each flight contains.
*/
type Flight = {
  id: string;
  airline: string;
  flightNumber: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  price: number;
};


export default function FlightsScreen() {

  /*
    flights stores the data received from backend.
  */
  const [flights, setFlights] = useState<Flight[]>([]);


  /*
    loading tells us whether the API request
    is still running.
  */
  const [loading, setLoading] = useState(true);


  /*
    error stores an error message if
    the backend request fails.
  */
  const [error, setError] = useState("");


  /*
    This function calls our backend API.
  */
  const getFlights = async () => {

    try {

      setLoading(true);
      setError("");

      /*
        Send GET request to:

        http://localhost:5000/api/flights
      */
      const response = await fetch(
        `${API_URL}/api/flights`
      );


      /*
        Convert backend response into JavaScript data.
      */
      const data = await response.json();


      /*
        Check whether backend says the request was successful.
      */
      if (data.success) {

        setFlights(data.flights);

      } else {

        setError("Could not get flights.");

      }

    } catch (error) {

      console.log("Flight API Error:", error);

      setError(
        "Could not connect to the SafarSaathi server."
      );

    } finally {

      setLoading(false);

    }
  };


  /*
    useEffect runs when this screen opens.

    So as soon as the user opens the Flight screen,
    getFlights() will run automatically.
  */
  useEffect(() => {

    getFlights();

  }, []);


  return (
    <View style={styles.container}>

      {/* ================= HEADER ================= */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >

          <Text style={styles.backText}>
            ←
          </Text>

        </TouchableOpacity>


        <View>

          <Text style={styles.headerTitle}>
            Search Flights
          </Text>

          <Text style={styles.headerSubtitle}>
            Ahmedabad → Delhi
          </Text>

        </View>

      </View>


      {/* ================= CONTENT ================= */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        <Text style={styles.pageTitle}>
          Available Flights
        </Text>


        <Text style={styles.pageSubtitle}>
          Choose a flight for your journey
        </Text>


        {/* ================= LOADING ================= */}

        {loading && (

          <View style={styles.centerContainer}>

            <ActivityIndicator
              size="large"
              color="#123B6D"
            />

            <Text style={styles.loadingText}>
              Loading flights...
            </Text>

          </View>

        )}


        {/* ================= ERROR ================= */}

        {!loading && error !== "" && (

          <View style={styles.errorContainer}>

            <Text style={styles.errorIcon}>
              ⚠️
            </Text>

            <Text style={styles.errorText}>
              {error}
            </Text>


            <TouchableOpacity
              style={styles.retryButton}
              onPress={getFlights}
            >

              <Text style={styles.retryText}>
                Try Again
              </Text>

            </TouchableOpacity>

          </View>

        )}


        {/* ================= FLIGHTS ================= */}

        {!loading &&
          error === "" &&
          flights.map((flight) => (

            <View
              key={flight.id}
              style={styles.flightCard}
            >

              {/* Airline */}

              <View style={styles.airlineRow}>

                <View style={styles.airlineIcon}>

                  <Text style={styles.airplane}>
                    ✈️
                  </Text>

                </View>


                <View style={styles.airlineInfo}>

                  <Text style={styles.airlineName}>
                    {flight.airline}
                  </Text>

                  <Text style={styles.flightNumber}>
                    {flight.flightNumber}
                  </Text>

                </View>

              </View>


              {/* Route */}

              <View style={styles.routeRow}>

                {/* Departure */}

                <View style={styles.timeContainer}>

                  <Text style={styles.time}>
                    {flight.departure}
                  </Text>

                  <Text style={styles.location}>
                    {flight.from}
                  </Text>

                </View>


                {/* Flight arrow */}

                <View style={styles.routeLine}>

                  <View style={styles.line} />

                  <Text style={styles.routeIcon}>
                    ✈
                  </Text>

                  <View style={styles.line} />

                </View>


                {/* Arrival */}

                <View style={styles.timeContainer}>

                  <Text style={styles.time}>
                    {flight.arrival}
                  </Text>

                  <Text style={styles.location}>
                    {flight.to}
                  </Text>

                </View>

              </View>


              {/* Bottom section */}

              <View style={styles.bottomRow}>

                <View>

                  <Text style={styles.priceLabel}>
                    Price
                  </Text>

                  <Text style={styles.price}>
                    ₹{flight.price}
                  </Text>

                </View>

<TouchableOpacity
  style={styles.selectButton}
  onPress={() => {
    router.push({
      pathname: "/(tabs)/passengers",
      params: {
        flightId: flight.id,
        airline: flight.airline,
        flightNumber: flight.flightNumber,
        from: flight.from,
        to: flight.to,
        price: flight.price.toString(),
      },
    });
  }}
>
  <Text style={styles.selectButtonText}>
    Select
  </Text>
</TouchableOpacity>

              </View>

            </View>

          ))}


        {/* ================= EMPTY ================= */}

        {!loading &&
          error === "" &&
          flights.length === 0 && (

            <View style={styles.emptyContainer}>

              <Text style={styles.emptyIcon}>
                ✈️
              </Text>

              <Text style={styles.emptyTitle}>
                No flights found
              </Text>

              <Text style={styles.emptyText}>
                There are no flights available right now.
              </Text>

            </View>

          )}

      </ScrollView>

    </View>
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

  pageTitle: {
    fontSize: 25,

    fontWeight: "700",

    color: "#172033",
  },

  pageSubtitle: {
    fontSize: 15,

    color: "#6B7280",

    marginTop: 5,

    marginBottom: 20,
  },


  /* ================= LOADING ================= */

  centerContainer: {
    alignItems: "center",

    justifyContent: "center",

    paddingVertical: 80,
  },

  loadingText: {
    marginTop: 12,

    fontSize: 15,

    color: "#6B7280",
  },


  /* ================= ERROR ================= */

  errorContainer: {
    backgroundColor: "#FFFFFF",

    borderRadius: 16,

    padding: 25,

    alignItems: "center",
  },

  errorIcon: {
    fontSize: 35,
  },

  errorText: {
    fontSize: 15,

    color: "#DC2626",

    textAlign: "center",

    marginTop: 10,

    marginBottom: 18,
  },

  retryButton: {
    backgroundColor: "#123B6D",

    paddingHorizontal: 25,

    paddingVertical: 12,

    borderRadius: 10,
  },

  retryText: {
    color: "#FFFFFF",

    fontSize: 15,

    fontWeight: "700",
  },


  /* ================= FLIGHT CARD ================= */

  flightCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 16,

    elevation: 3,

    shadowColor: "#000",

    shadowOpacity: 0.07,

    shadowRadius: 7,

    shadowOffset: {
      width: 0,
      height: 3,
    },
  },


  /* ================= AIRLINE ================= */

  airlineRow: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 20,
  },

  airlineIcon: {
    width: 45,

    height: 45,

    borderRadius: 23,

    backgroundColor: "#EEF4FB",

    alignItems: "center",

    justifyContent: "center",

    marginRight: 12,
  },

  airplane: {
    fontSize: 23,
  },

  airlineInfo: {
    flex: 1,
  },

  airlineName: {
    fontSize: 17,

    fontWeight: "700",

    color: "#172033",
  },

  flightNumber: {
    fontSize: 13,

    color: "#6B7280",

    marginTop: 3,
  },


  /* ================= ROUTE ================= */

  routeRow: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    marginBottom: 20,
  },

  timeContainer: {
    width: 80,
  },

  time: {
    fontSize: 16,

    fontWeight: "700",

    color: "#172033",
  },

  location: {
    fontSize: 13,

    color: "#6B7280",

    marginTop: 4,
  },

  routeLine: {
    flex: 1,

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 8,
  },

  line: {
    flex: 1,

    height: 1,

    backgroundColor: "#D1D5DB",
  },

  routeIcon: {
    fontSize: 16,

    color: "#123B6D",

    marginHorizontal: 5,
  },


  /* ================= BOTTOM ================= */

  bottomRow: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    borderTopWidth: 1,

    borderTopColor: "#F0F1F3",

    paddingTop: 15,
  },

  priceLabel: {
    fontSize: 12,

    color: "#9CA3AF",
  },

  price: {
    fontSize: 20,

    fontWeight: "700",

    color: "#123B6D",

    marginTop: 2,
  },

  selectButton: {
    backgroundColor: "#123B6D",

    paddingHorizontal: 25,

    paddingVertical: 11,

    borderRadius: 10,
  },

  selectButtonText: {
    color: "#FFFFFF",

    fontSize: 14,

    fontWeight: "700",
  },


  /* ================= EMPTY ================= */

  emptyContainer: {
    alignItems: "center",

    paddingVertical: 70,
  },

  emptyIcon: {
    fontSize: 45,
  },

  emptyTitle: {
    fontSize: 18,

    fontWeight: "700",

    color: "#172033",

    marginTop: 12,
  },

  emptyText: {
    fontSize: 14,

    color: "#6B7280",

    marginTop: 5,

    textAlign: "center",
  },

});