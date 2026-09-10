import { Stack, router } from "expo-router";
import { TouchableOpacity, Text } from "react-native";

export default function RootLayout() {
  const HomeButton = () => (
    <TouchableOpacity onPress={() => router.replace("/(tabs)")} style={{ marginRight: 15 }}>
      <Text style={{ fontSize: 22 }}>🏠</Text>
    </TouchableOpacity>
  );

  return (
    <Stack>

      {/* ================= LOGIN ================= */}
;
      <Stack.Screen
        name="login"
        options={{
          headerShown: false,
        }}
      />

      {/* ================= SIGN UP ================= */}

      <Stack.Screen
        name="signup"
        options={{
          headerShown: false,
        }}
      />

      {/* ================= TABS ================= */}

      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      {/* ================= FLIGHT RESULTS ================= */}

      <Stack.Screen
        name="flight-results"
        options={{
          title: "Flight Results",
          headerRight: () => <HomeButton />,
        }}
      />

      {/* ================= FLIGHT DETAILS ================= */}

      <Stack.Screen
        name="flight-details"
        options={{
          title: "Flight Details",
          headerRight: () => <HomeButton />,
        }}
      />

      {/* ================= BOOKING PASSENGERS ================= */}

      <Stack.Screen
        name="booking-passengers"
        options={{
          title: "Passengers",
          headerRight: () => <HomeButton />,
        }}
      />

      {/* ================= BOOKING BAGGAGE ================= */}

      <Stack.Screen
        name="booking-baggage"
        options={{
          title: "Baggage",
          headerRight: () => <HomeButton />,
        }}
      />

      {/* ================= BOOKING REVIEW ================= */}

      <Stack.Screen
        name="booking-review"
        options={{
          title: "Review Booking",
          headerRight: () => <HomeButton />,
        }}
      />

      {/* ================= BOOKING SUCCESS ================= */}

      <Stack.Screen
        name="booking-success"
        options={{
          headerShown: false,
        }}
      />

      {/* ================= AIRPORT GUIDE ================= */}

      <Stack.Screen
        name="airport-guide"
        options={{
          title: "Airport Guide",
        }}
      />

      {/* ================= AIRPORT MAP ================= */}

      <Stack.Screen
        name="airport-map"
        options={{
          title: "Airport Map",
        }}
      />

      {/* ================= SETTINGS ================= */}

      <Stack.Screen
        name="settings"
        options={{
          headerShown: false,
        }}
      />

    </Stack>
  );
}