import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
} from "react-native";
import { router } from "expo-router";



const airports = [
  {
    id: "amd",
    name: "Sardar Vallabhbhai Patel International Airport",
    code: "AMD",
    city: "Ahmedabad",
    latitude: 23.0772,
    longitude: 72.6347,
  },
  {
    id: "del",
    name: "Indira Gandhi International Airport",
    code: "DEL",
    city: "Delhi",
    latitude: 28.5562,
    longitude: 77.1000,
  },
  {
    id: "bom",
    name: "Chhatrapati Shivaji Maharaj International Airport",
    code: "BOM",
    city: "Mumbai",
    latitude: 19.0896,
    longitude: 72.8656,
  },
  {
    id: "blr",
    name: "Kempegowda International Airport",
    code: "BLR",
    city: "Bengaluru",
    latitude: 13.1986,
    longitude: 77.7066,
  },
  {
    id: "hyd",
    name: "Rajiv Gandhi International Airport",
    code: "HYD",
    city: "Hyderabad",
    latitude: 17.2403,
    longitude: 78.4294,
  },
];

const airportFacilities = [
  {
    id: "terminal",
    icon: "🏢",
    title: "Terminal",
    description: "Main airport terminal",
  },
  {
    id: "checkin",
    icon: "🧾",
    title: "Check-in",
    description: "Airline check-in counters",
  },
  {
    id: "security",
    icon: "🛂",
    title: "Security",
    description: "Security checking area",
  },
  {
    id: "gate",
    icon: "🛫",
    title: "Gates",
    description: "Departure boarding gates",
  },
  {
    id: "food",
    icon: "🍔",
    title: "Food",
    description: "Restaurants and cafes",
  },
  {
    id: "lounge",
    icon: "🛋️",
    title: "Lounge",
    description: "Airport waiting lounge",
  },
  {
    id: "restroom",
    icon: "🚻",
    title: "Restroom",
    description: "Passenger restrooms",
  },
  {
    id: "parking",
    icon: "🚗",
    title: "Parking",
    description: "Airport parking area",
  },
];

export default function AirportMap() {
  const [selectedAirport, setSelectedAirport] = useState(
    airports[0]
  );

  const [selectedFacility, setSelectedFacility] = useState(
    null
  );

  const [showAirports, setShowAirports] = useState(false);

  const getFacilityCoordinate = (index) => {
    const positions = [
      {
        latitude: selectedAirport.latitude + 0.002,
        longitude: selectedAirport.longitude - 0.002,
      },
      {
        latitude: selectedAirport.latitude + 0.001,
        longitude: selectedAirport.longitude - 0.001,
      },
      {
        latitude: selectedAirport.latitude + 0.001,
        longitude: selectedAirport.longitude + 0.001,
      },
      {
        latitude: selectedAirport.latitude + 0.002,
        longitude: selectedAirport.longitude + 0.002,
      },
      {
        latitude: selectedAirport.latitude - 0.001,
        longitude: selectedAirport.longitude + 0.002,
      },
      {
        latitude: selectedAirport.latitude - 0.002,
        longitude: selectedAirport.longitude + 0.001,
      },
      {
        latitude: selectedAirport.latitude - 0.002,
        longitude: selectedAirport.longitude - 0.001,
      },
      {
        latitude: selectedAirport.latitude - 0.001,
        longitude: selectedAirport.longitude - 0.002,
      },
    ];

    return positions[index];
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>‹</Text>
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Airport Map</Text>
            <Text style={styles.subtitle}>
              Explore airport locations
            </Text>
          </View>

          <Pressable
            style={[styles.backButton, { marginRight: 0 }]}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={{ fontSize: 22 }}>🏠</Text>
          </Pressable>
        </View>

        {/* AIRPORT SELECTOR */}

        <Text style={styles.sectionLabel}>SELECT AIRPORT</Text>

        <Pressable
          style={styles.airportSelector}
          onPress={() => setShowAirports(!showAirports)}
        >
          <View style={styles.codeBox}>
            <Text style={styles.codeText}>
              {selectedAirport.code}
            </Text>
          </View>

          <View style={styles.airportInfo}>
            <Text style={styles.cityText}>
              {selectedAirport.city}
            </Text>

            <Text style={styles.airportName}>
              {selectedAirport.name}
            </Text>
          </View>

          <Text style={styles.arrow}>
            {showAirports ? "⌃" : "⌄"}
          </Text>
        </Pressable>

        {/* AIRPORT OPTIONS */}

        {showAirports && (
          <View style={styles.airportList}>
            {airports.map((airport) => (
              <Pressable
                key={airport.id}
                style={styles.airportOption}
                onPress={() => {
                  setSelectedAirport(airport);
                  setShowAirports(false);
                  setSelectedFacility(null);
                }}
              >
                <View style={styles.smallCode}>
                  <Text style={styles.smallCodeText}>
                    {airport.code}
                  </Text>
                </View>

                <View style={styles.optionInfo}>
                  <Text style={styles.optionCity}>
                    {airport.city}
                  </Text>

                  <Text
                    style={styles.optionName}
                    numberOfLines={1}
                  >
                    {airport.name}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        {/* REAL MAP */}

        <View style={styles.mapHeader}>
          <View>
            <Text style={styles.mapTitle}>Live Map View</Text>
            <Text style={styles.mapSubtitle}>
              Tap a marker to view airport facilities
            </Text>
          </View>

          <View style={styles.mapBadge}>
            <Text style={styles.mapBadgeText}>MAP</Text>
          </View>
        </View>

        <View style={styles.mapContainer}>
          <MapView
            provider={PROVIDER_DEFAULT}
            style={styles.map}
            initialRegion={{
              latitude: selectedAirport.latitude,
              longitude: selectedAirport.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            region={{
              latitude: selectedAirport.latitude,
              longitude: selectedAirport.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            showsUserLocation={false}
            showsCompass={true}
            showsScale={true}
            zoomEnabled={true}
            scrollEnabled={true}
            rotateEnabled={true}
          >
            {/* MAIN AIRPORT */}

            <Marker
              coordinate={{
                latitude: selectedAirport.latitude,
                longitude: selectedAirport.longitude,
              }}
              title={selectedAirport.name}
              description={`${selectedAirport.code} Airport`}
            >
              <View style={styles.mainMarker}>
                <Text style={styles.mainMarkerIcon}>✈️</Text>
              </View>
            </Marker>

            {/* FACILITY MARKERS */}

            {airportFacilities.map((facility, index) => {
              const coordinate = getFacilityCoordinate(index);

              return (
                <Marker
                  key={facility.id}
                  coordinate={coordinate}
                  title={facility.title}
                  description={facility.description}
                  onPress={() =>
                    setSelectedFacility(facility.id)
                  }
                >
                  <View
                    style={[
                      styles.facilityMarker,
                      selectedFacility === facility.id &&
                        styles.selectedMarker,
                    ]}
                  >
                    <Text style={styles.markerIcon}>
                      {facility.icon}
                    </Text>
                  </View>
                </Marker>
              );
            })}
          </MapView>

          {/* MAP LABEL */}

          <View style={styles.mapLabel}>
            <Text style={styles.mapLabelIcon}>📍</Text>
            <Text style={styles.mapLabelText}>
              {selectedAirport.code} Airport
            </Text>
          </View>
        </View>

        {/* SELECTED FACILITY */}

        {selectedFacility && (
          <View style={styles.selectedCard}>
            {(() => {
              const facility = airportFacilities.find(
                (item) => item.id === selectedFacility
              );

              if (!facility) return null;

              return (
                <>
                  <View style={styles.selectedIcon}>
                    <Text style={styles.selectedEmoji}>
                      {facility.icon}
                    </Text>
                  </View>

                  <View style={styles.selectedInfo}>
                    <Text style={styles.selectedTitle}>
                      {facility.title}
                    </Text>

                    <Text style={styles.selectedDescription}>
                      {facility.description}
                    </Text>
                  </View>

                  <Pressable
                    style={styles.closeButton}
                    onPress={() => setSelectedFacility(null)}
                  >
                    <Text style={styles.closeText}>×</Text>
                  </Pressable>
                </>
              );
            })()}
          </View>
        )}

        {/* FACILITIES */}

        <Text style={styles.facilitiesTitle}>
          Airport Facilities
        </Text>

        <View style={styles.facilitiesGrid}>
          {airportFacilities.map((facility) => (
            <Pressable
              key={facility.id}
              style={styles.facilityCard}
              onPress={() =>
                setSelectedFacility(facility.id)
              }
            >
              <Text style={styles.facilityIcon}>
                {facility.icon}
              </Text>

              <Text style={styles.facilityTitle}>
                {facility.title}
              </Text>

              <Text style={styles.facilityDescription}>
                {facility.description}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.footer}>
          SafarSaathi • Airport Navigation
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    elevation: 2,
  },

  backText: {
    fontSize: 34,
    color: "#172033",
    marginTop: -4,
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172033",
  },

  subtitle: {
    fontSize: 13,
    color: "#737B89",
    marginTop: 3,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#727B8B",
    letterSpacing: 0.8,
    marginBottom: 8,
  },

  airportSelector: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  codeBox: {
    width: 50,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  codeText: {
    fontSize: 13,
    fontWeight: "900",
    color: "#3E66A5",
  },

  airportInfo: {
    flex: 1,
  },

  cityText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172033",
  },

  airportName: {
    fontSize: 11,
    color: "#737B89",
    marginTop: 2,
  },

  arrow: {
    fontSize: 22,
    color: "#687282",
  },

  airportList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginTop: 8,
    padding: 10,
    elevation: 3,
  },

  airportOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F4",
  },

  smallCode: {
    width: 45,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#EEF4FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  smallCodeText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#3E66A5",
  },

  optionInfo: {
    flex: 1,
  },

  optionCity: {
    fontSize: 14,
    fontWeight: "800",
    color: "#172033",
  },

  optionName: {
    fontSize: 10,
    color: "#737B89",
    marginTop: 2,
  },

  mapHeader: {
    marginTop: 25,
    marginBottom: 11,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  mapTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
  },

  mapSubtitle: {
    fontSize: 11,
    color: "#737B89",
    marginTop: 3,
  },

  mapBadge: {
    backgroundColor: "#EAF2FF",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  mapBadgeText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#416BA5",
  },

  mapContainer: {
    height: 430,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#E5E5E5",
  },

  map: {
    width: "100%",
    height: "100%",
  },

  mapLabel: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  mapLabelIcon: {
    fontSize: 15,
    marginRight: 5,
  },

  mapLabelText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#172033",
  },

  mainMarker: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#4C78B5",
    elevation: 5,
  },

  mainMarkerIcon: {
    fontSize: 22,
  },

  facilityMarker: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    elevation: 4,
  },

  selectedMarker: {
    borderColor: "#4C78B5",
    transform: [{ scale: 1.2 }],
  },

  markerIcon: {
    fontSize: 18,
  },

  selectedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  selectedIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  selectedEmoji: {
    fontSize: 21,
  },

  selectedInfo: {
    flex: 1,
  },

  selectedTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#172033",
  },

  selectedDescription: {
    fontSize: 11,
    color: "#737B89",
    marginTop: 3,
  },

  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F1F3F6",
    alignItems: "center",
    justifyContent: "center",
  },

  closeText: {
    fontSize: 20,
    color: "#687282",
  },

  facilitiesTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
    marginTop: 25,
    marginBottom: 12,
  },

  facilitiesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  facilityCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EEF0F4",
  },

  facilityIcon: {
    fontSize: 24,
    marginBottom: 7,
  },

  facilityTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#172033",
  },

  facilityDescription: {
    fontSize: 10,
    color: "#737B89",
    marginTop: 3,
    lineHeight: 14,
  },

  footer: {
    textAlign: "center",
    color: "#9AA1AE",
    fontSize: 11,
    marginTop: 18,
  },
});