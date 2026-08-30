import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="flight-results"
        options={{
          title: "Flight Results",
        }}
      />

      <Stack.Screen
        name="flight-details"
        options={{
          title: "Flight Details",
        }}
      />

      <Stack.Screen
        name="booking-passengers"
        options={{
          title: "Passengers",
        }}
      />

      <Stack.Screen
        name="booking-baggage"
        options={{
          title: "Baggage",
        }}
      />

      <Stack.Screen
        name="booking-review"
        options={{
          title: "Review Booking",
        }}
      />

      <Stack.Screen
        name="booking-success"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="airport-guide"
        options={{
          title: "Airport Guide",
        }}
      />

      <Stack.Screen
        name="airport-map"
        options={{
          title: "Airport Map",
        }}
      />
    </Stack>
  );
}