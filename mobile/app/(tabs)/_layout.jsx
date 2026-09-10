import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      <Tabs.Screen
        name="flights"
        options={{
          title: "Flights",
        }}
      />

      <Tabs.Screen
        name="trips"
        options={{
          title: "My Trips",
        }}
      />

      <Tabs.Screen
        name="passengers"
        options={{
          title: "Passengers",
          href: null,
        }}
      />

    <Tabs.Screen
  name="camera"
  options={{
    title: "Camera",
    href: null,
  }}
/>

<Tabs.Screen
  name="documents"
  options={{
    title: "Documents",
    href: null,
  }}
/>

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />

      <Tabs.Screen
        name="booking-confirmation"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}