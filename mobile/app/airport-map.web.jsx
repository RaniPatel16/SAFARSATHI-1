import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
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

const facilities = [
  {
    id: "terminal",
    icon: "🏢",
    title: "Terminal",
    description: "Main airport terminal",
    latitudeOffset: 0.002,
    longitudeOffset: -0.002,
  },
  {
    id: "checkin",
    icon: "🧾",
    title: "Check-in",
    description: "Airline check-in counters",
    latitudeOffset: 0.001,
    longitudeOffset: -0.001,
  },
  {
    id: "security",
    icon: "🛂",
    title: "Security",
    description: "Security checking area",
    latitudeOffset: 0.001,
    longitudeOffset: 0.001,
  },
  {
    id: "gate",
    icon: "🛫",
    title: "Gates",
    description: "Departure boarding gates",
    latitudeOffset: 0.002,
    longitudeOffset: 0.002,
  },
  {
    id: "food",
    icon: "🍔",
    title: "Food",
    description: "Restaurants and cafes",
    latitudeOffset: -0.001,
    longitudeOffset: 0.002,
  },
  {
    id: "lounge",
    icon: "🛋️",
    title: "Lounge",
    description: "Airport waiting lounge",
    latitudeOffset: -0.002,
    longitudeOffset: 0.001,
  },
  {
    id: "restroom",
    icon: "🚻",
    title: "Restroom",
    description: "Passenger restrooms",
    latitudeOffset: -0.002,
    longitudeOffset: -0.001,
  },
  {
    id: "parking",
    icon: "🚗",
    title: "Parking",
    description: "Airport parking area",
    latitudeOffset: -0.001,
    longitudeOffset: -0.002,
  },
];

export default function AirportMapWeb() {
  const [selectedAirport, setSelectedAirport] = useState(
    airports[0]
  );

  const [showAirports, setShowAirports] = useState(false);

  const [selectedFacility, setSelectedFacility] =
    useState(null);

  const getFacilityCoordinate = (facility) => {
    return {
      latitude: selectedAirport.latitude + facility.latitudeOffset,
      longitude: selectedAirport.longitude + facility.longitudeOffset,
    };
  };

  const selectedCoordinate = selectedFacility
    ? getFacilityCoordinate(selectedFacility)
    : {
        latitude: selectedAirport.latitude,
        longitude: selectedAirport.longitude,
      };

  const mapUrl = useMemo(() => {
    const latitude = selectedCoordinate.latitude;
    const longitude = selectedCoordinate.longitude;

    const delta = selectedFacility ? 0.008 : 0.025;

    const left = longitude - delta;
    const right = longitude + delta;
    const bottom = latitude - delta;
    const top = latitude + delta;

    return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${latitude}%2C${longitude}`;
  }, [selectedAirport, selectedFacility]);

  const selectFacility = (facility) => {
    setSelectedFacility(facility);
  };

  const openFullMap = () => {
    if (typeof window !== "undefined") {
      window.open(
        `https://www.openstreetmap.org/?mlat=${selectedCoordinate.latitude}&mlon=${selectedCoordinate.longitude}#map=17/${selectedCoordinate.latitude}/${selectedCoordinate.longitude}`,
        "_blank"
      );
    }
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

          <View style={styles.headerText}>
            <Text style={styles.title}>Airport Map</Text>

            <Text style={styles.subtitle}>
              Explore airport locations
            </Text>
          </View>
        </View>

        {/* AIRPORT SELECTOR */}

        <Text style={styles.sectionLabel}>
          SELECT AIRPORT
        </Text>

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

            <Text
              style={styles.airportName}
              numberOfLines={1}
            >
              {selectedAirport.name}
            </Text>
          </View>

          <Text style={styles.arrow}>
            {showAirports ? "⌃" : "⌄"}
          </Text>
        </Pressable>

        {/* AIRPORT LIST */}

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

        {/* MAP HEADER */}

        <View style={styles.mapHeader}>
          <View>
            <Text style={styles.mapTitle}>
              Live Map View
            </Text>

            <Text style={styles.mapSubtitle}>
              Click a facility to locate it
            </Text>
          </View>

          <View style={styles.mapBadge}>
            <Text style={styles.mapBadgeText}>
              LIVE MAP
            </Text>
          </View>
        </View>

        {/* REAL MAP */}

        <View style={styles.mapContainer}>
          <iframe
            key={`${selectedAirport.id}-${selectedFacility?.id ?? "airport"}`}
            src={mapUrl}
            title={`${selectedAirport.city} Airport Map`}
            style={styles.iframe}
            loading="lazy"
          />

          {/* MAP LOCATION OVERLAY */}

          <View style={styles.mapLocation}>
            <View
              style={[
                styles.locationMarker,
                selectedFacility && styles.facilityLocationMarker,
              ]}
            >
              <Text style={styles.locationMarkerIcon}>
                {selectedFacility
                  ? selectedFacility.icon
                  : "✈️"}
              </Text>
            </View>

            <View style={styles.locationLabel}>
              <Text style={styles.locationLabelTitle}>
                {selectedFacility
                  ? selectedFacility.title
                  : `${selectedAirport.code} Airport`}
              </Text>

              <Text style={styles.locationLabelText}>
                {selectedFacility
                  ? selectedFacility.description
                  : selectedAirport.city}
              </Text>
            </View>
          </View>
        </View>

        {/* CURRENT LOCATION */}

        <View style={styles.currentLocationCard}>
          <View style={styles.currentIcon}>
            <Text style={styles.currentEmoji}>
              {selectedFacility
                ? selectedFacility.icon
                : "📍"}
            </Text>
          </View>

          <View style={styles.currentInfo}>
            <Text style={styles.currentTitle}>
              {selectedFacility
                ? selectedFacility.title
                : `${selectedAirport.city} Airport`}
            </Text>

            <Text style={styles.currentDescription}>
              {selectedFacility
                ? selectedFacility.description
                : "Select a facility below to focus the map on its location."}
            </Text>
          </View>

          {selectedFacility && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSelectedFacility(null)}
            >
              <Text style={styles.clearText}>×</Text>
            </Pressable>
          )}
        </View>

        {/* FULL MAP */}

        <Pressable
          style={styles.openMapButton}
          onPress={openFullMap}
        >
          <Text style={styles.openMapIcon}>🗺️</Text>

          <Text style={styles.openMapText}>
            Open Full Map
          </Text>
        </Pressable>

        {/* FACILITIES */}

        <View style={styles.facilityHeader}>
          <Text style={styles.facilitiesTitle}>
            Airport Facilities
          </Text>

          <Text style={styles.facilityCount}>
            {facilities.length} locations
          </Text>
        </View>

        <View style={styles.facilitiesGrid}>
          {facilities.map((facility) => {
            const isSelected =
              selectedFacility?.id === facility.id;

            return (
              <Pressable
                key={facility.id}
                style={[
                  styles.facilityCard,
                  isSelected && styles.facilitySelected,
                ]}
                onPress={() => selectFacility(facility)}
              >
                <View
                  style={[
                    styles.facilityIconBox,
                    isSelected &&
                      styles.facilityIconBoxSelected,
                  ]}
                >
                  <Text style={styles.facilityIcon}>
                    {facility.icon}
                  </Text>
                </View>

                <View style={styles.facilityText}>
                  <Text style={styles.facilityTitle}>
                    {facility.title}
                  </Text>

                  <Text style={styles.facilityDescription}>
                    {facility.description}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.facilityArrow,
                    isSelected &&
                      styles.facilityArrowSelected,
                  ]}
                >
                  {isSelected ? "✓" : "›"}
                </Text>
              </Pressable>
            );
          })}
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

  headerText: {
    flex: 1,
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
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  mapBadgeText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#416BA5",
  },

  mapContainer: {
    height: 450,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#E5E5E5",
    borderWidth: 1,
    borderColor: "#DDE2E8",
    position: "relative",
  },

  iframe: {
    width: "100%",
    height: "100%",
    border: "0",
  },

  mapLocation: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [
      { translateX: -65 },
      { translateY: -38 },
    ],
    flexDirection: "row",
    alignItems: "center",
  },

  locationMarker: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    borderWidth: 3,
    borderColor: "#4C78B5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  facilityLocationMarker: {
    borderColor: "#3E66A5",
  },

  locationMarkerIcon: {
    fontSize: 20,
  },

  locationLabel: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
    marginLeft: 7,
    maxWidth: 160,
    elevation: 4,
  },

  locationLabelTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#172033",
  },

  locationLabelText: {
    fontSize: 9,
    color: "#737B89",
    marginTop: 2,
  },

  currentLocationCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  currentIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  currentEmoji: {
    fontSize: 21,
  },

  currentInfo: {
    flex: 1,
  },

  currentTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#172033",
  },

  currentDescription: {
    fontSize: 11,
    color: "#737B89",
    marginTop: 3,
    lineHeight: 16,
  },

  clearButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F1F3F6",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  clearText: {
    fontSize: 20,
    color: "#687282",
  },

  openMapButton: {
    marginTop: 12,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE3ED",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  openMapIcon: {
    fontSize: 18,
    marginRight: 8,
  },

  openMapText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#3E66A5",
  },

  facilityHeader: {
    marginTop: 25,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  facilitiesTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
  },

  facilityCount: {
    fontSize: 11,
    color: "#737B89",
  },

  facilitiesGrid: {
    width: "100%",
  },

  facilityCard: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EEF0F4",
    flexDirection: "row",
    alignItems: "center",
  },

  facilitySelected: {
    borderColor: "#4C78B5",
    backgroundColor: "#F4F8FF",
  },

  facilityIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: "#F1F4F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  facilityIconBoxSelected: {
    backgroundColor: "#E3EEFF",
  },

  facilityIcon: {
    fontSize: 22,
  },

  facilityText: {
    flex: 1,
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
  },

  facilityArrow: {
    fontSize: 23,
    color: "#9AA1AE",
    marginLeft: 8,
  },

  facilityArrowSelected: {
    fontSize: 17,
    color: "#3E66A5",
  },

  footer: {
    textAlign: "center",
    color: "#9AA1AE",
    fontSize: 11,
    marginTop: 20,
  },
});