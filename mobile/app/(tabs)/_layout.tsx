import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // We use the SafarSaathi
        // hamburger menu instead of a visible
        // bottom navigation bar.
        tabBarStyle: {
          display: "none",
        },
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
        }}
      />

    <Tabs.Screen
  name="camera"
  options={{
    title: "Camera",
  }}
/>

<Tabs.Screen
  name="documents"
  options={{
    title: "Documents",
  }}
/>

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
        }}
      />
    </Tabs>
  );
}