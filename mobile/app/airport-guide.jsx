import React, { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";





const airports = [
  {
    id: "amd",
    name: "Sardar Vallabhbhai Patel International Airport",
    code: "AMD",
    city: "Ahmedabad",
    terminal: "Terminal 1",
  },
  {
    id: "del",
    name: "Indira Gandhi International Airport",
    code: "DEL",
    city: "Delhi",
    terminal: "Terminal 1, 2 & 3",
  },
  {
    id: "bom",
    name: "Chhatrapati Shivaji Maharaj International Airport",
    code: "BOM",
    city: "Mumbai",
    terminal: "Terminal 1 & 2",
  },
  {
    id: "blr",
    name: "Kempegowda International Airport",
    code: "BLR",
    city: "Bengaluru",
    terminal: "Terminal 1 & 2",
  },
  {
    id: "hyd",
    name: "Rajiv Gandhi International Airport",
    code: "HYD",
    city: "Hyderabad",
    terminal: "Main Terminal",
  },
];

const guideData = {
  amd: [
    {
      id: "checkin",
      icon: "🧾",
      title: "Check-in",
      short: "Complete your check-in before heading to security.",
      details:
        "Reach the airport early and check your airline counter or kiosk. Keep your ID and booking information ready. Online check-in can save time.",
    },
    {
      id: "security",
      icon: "🛂",
      title: "Security Check",
      short: "Follow airport security instructions.",
      details:
        "Keep your boarding pass and ID ready. Place permitted electronic items and baggage as instructed by security staff and follow all airport security rules.",
    },
    {
      id: "boarding",
      icon: "🛫",
      title: "Boarding",
      short: "Find your gate and reach it on time.",
      details:
        "Check your boarding pass for the gate number. Monitor airport displays for changes and reach your boarding gate before the boarding deadline.",
    },
    {
      id: "baggage",
      icon: "🧳",
      title: "Baggage",
      short: "Know where to drop and collect your baggage.",
      details:
        "For checked baggage, visit your airline's baggage-drop counter. After arrival, follow signs to baggage claim and check the display for your carousel.",
    },
    {
      id: "terminal",
      icon: "🏢",
      title: "Terminals",
      short: "Find the correct terminal for your flight.",
      details:
        "Your airline and boarding information can help you identify the correct terminal. Always verify terminal information before leaving for the airport.",
    },
    {
      id: "food",
      icon: "🍔",
      title: "Food & Restaurants",
      short: "Find food and refreshment options.",
      details:
        "Food outlets may be available in public and departure areas. Check airport signs and information desks to find restaurants, cafes and snack options.",
    },
    {
      id: "lounge",
      icon: "🛋️",
      title: "Airport Lounges",
      short: "Relax before your flight.",
      details:
        "Airport lounges may provide seating, refreshments and other facilities. Access depends on the airport, airline, ticket or membership.",
    },
    {
      id: "restroom",
      icon: "🚻",
      title: "Restrooms",
      short: "Locate restrooms around the terminal.",
      details:
        "Restrooms are generally located throughout airport terminals. Follow the restroom signs or ask an airport information desk for assistance.",
    },
    {
      id: "parking",
      icon: "🚗",
      title: "Parking",
      short: "Information about airport parking.",
      details:
        "Use designated airport parking areas and follow parking signs. Check the airport's current parking rules and charges before your journey.",
    },
    {
      id: "transport",
      icon: "🚌",
      title: "Transportation",
      short: "Find ways to travel to and from the airport.",
      details:
        "Depending on the airport, transportation can include taxis, buses, app-based cabs and private vehicles. Use official pickup and drop-off areas.",
    },
    {
      id: "emergency",
      icon: "🚨",
      title: "Emergency & Help",
      short: "Get assistance when you need it.",
      details:
        "For emergencies, contact airport security or airport staff immediately. Information desks can also help with directions and general airport assistance.",
    },
  ],
};

const createGuideForAirport = (airportId) => {
  const baseGuide = guideData.amd;

  return baseGuide.map((item) => ({
    ...item,
    details:
      item.details +
      ` This information is provided as a general travel guide for ${airports.find((a) => a.id === airportId)?.city ?? "the selected airport"}.`,
  }));
};

export default function AirportGuide() {
  const [selectedAirport, setSelectedAirport] = useState(airports[0]);
  const [search, setSearch] = useState("");
  const [showAirports, setShowAirports] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const filteredAirports = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return airports;
    }

    return airports.filter(
      (airport) =>
        airport.name.toLowerCase().includes(query) ||
        airport.city.toLowerCase().includes(query) ||
        airport.code.toLowerCase().includes(query)
    );
  }, [search]);

  const guideItems = useMemo(
    () => createGuideForAirport(selectedAirport.id),
    [selectedAirport.id]
  );

  const selectAirport = (airport) => {
    setSelectedAirport(airport);
    setSearch("");
    setShowAirports(false);
    setExpandedId(null);
  };

  const handleGuidePress = (item) => {
    setExpandedId((current) => (current === item.id ? null : item.id));
  };

  const showEmergency = () => {
    Alert.alert(
      "Emergency & Help",
      "For an emergency, contact airport security or airport staff immediately. Follow official airport instructions."
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>

          <View style={styles.headerTextContainer}>
            <Text style={styles.title}>Airport Guide</Text>
            <Text style={styles.subtitle}>
              Everything you need for your airport journey
            </Text>
          </View>

          <Pressable
            style={[styles.backButton, { marginRight: 0 }]}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={{ fontSize: 22 }}>🏠</Text>
          </Pressable>
        </View>

        {/* Airport Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SELECT AIRPORT</Text>

          <Pressable
            style={styles.selectedAirport}
            onPress={() => setShowAirports(!showAirports)}
          >
            <View style={styles.airportIcon}>
              <Text style={styles.airportIconText}>✈️</Text>
            </View>

            <View style={styles.selectedAirportInfo}>
              <Text style={styles.selectedAirportCity}>
                {selectedAirport.city}
              </Text>

              <Text
                style={styles.selectedAirportName}
                numberOfLines={2}
              >
                {selectedAirport.name}
              </Text>

              <Text style={styles.terminalText}>
                {selectedAirport.code} • {selectedAirport.terminal}
              </Text>
            </View>

            <Text style={styles.arrow}>
              {showAirports ? "⌃" : "⌄"}
            </Text>
          </Pressable>

          {showAirports && (
            <View style={styles.airportList}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search airport or city..."
                placeholderTextColor="#8A8A8A"
                value={search}
                onChangeText={setSearch}
                autoCapitalize="none"
              />

              {filteredAirports.length === 0 ? (
                <Text style={styles.noResult}>No airport found.</Text>
              ) : (
                filteredAirports.map((airport) => (
                  <Pressable
                    key={airport.id}
                    style={styles.airportOption}
                    onPress={() => selectAirport(airport)}
                  >
                    <View style={styles.optionCode}>
                      <Text style={styles.optionCodeText}>
                        {airport.code}
                      </Text>
                    </View>

                    <View style={styles.optionInfo}>
                      <Text style={styles.optionCity}>
                        {airport.city}
                      </Text>

                      <Text
                        style={styles.optionName}
                        numberOfLines={2}
                      >
                        {airport.name}
                      </Text>
                    </View>
                  </Pressable>
                ))
              )}
            </View>
          )}
        </View>

        {/* Quick Information */}
        <View style={styles.quickCard}>
          <View style={styles.quickIconContainer}>
            <Text style={styles.quickIcon}>📍</Text>
          </View>

          <View style={styles.quickText}>
            <Text style={styles.quickTitle}>
              {selectedAirport.city} Airport
            </Text>
            <Text style={styles.quickDescription}>
              Explore important airport facilities and travel tips
              before your flight.
            </Text>
          </View>
        </View>

        {/* Guide */}
        <View style={styles.guideHeader}>
          <Text style={styles.guideTitle}>Travel Guide</Text>
          <Text style={styles.guideCount}>
            {guideItems.length} guides
          </Text>
        </View>

        {guideItems.map((item) => {
          const isExpanded = expandedId === item.id;

          return (
            <Pressable
              key={item.id}
              style={[
                styles.guideCard,
                isExpanded && styles.guideCardExpanded,
              ]}
              onPress={() => handleGuidePress(item)}
            >
              <View style={styles.guideIconContainer}>
                <Text style={styles.guideIcon}>{item.icon}</Text>
              </View>

              <View style={styles.guideContent}>
                <View style={styles.guideTitleRow}>
                  <Text style={styles.cardTitle}>{item.title}</Text>

                  <Text style={styles.cardArrow}>
                    {isExpanded ? "⌃" : "›"}
                  </Text>
                </View>

                <Text style={styles.cardShort}>{item.short}</Text>

                {isExpanded && (
                  <View style={styles.detailsBox}>
                    <Text style={styles.detailsText}>
                      {item.details}
                    </Text>
                  </View>
                )}
              </View>
            </Pressable>
          );
        })}

        {/* Help */}
        <Pressable style={styles.helpCard} onPress={showEmergency}>
          <Text style={styles.helpIcon}>🚨</Text>

          <View style={styles.helpContent}>
            <Text style={styles.helpTitle}>Need Help?</Text>
            <Text style={styles.helpText}>
              Contact airport staff or the information desk for
              assistance.
            </Text>
          </View>

          <Text style={styles.helpArrow}>›</Text>
        </Pressable>

        <Text style={styles.footerText}>
          SafarSaathi • Your journey companion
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
    marginBottom: 25,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  backIcon: {
    fontSize: 34,
    lineHeight: 36,
    color: "#172033",
    marginTop: -3,
  },

  headerTextContainer: {
    flex: 1,
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#172033",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#6E7685",
    lineHeight: 19,
  },

  section: {
    marginBottom: 18,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#727B8B",
    marginBottom: 8,
    letterSpacing: 0.8,
  },

  selectedAirport: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  airportIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  airportIconText: {
    fontSize: 23,
  },

  selectedAirportInfo: {
    flex: 1,
  },

  selectedAirportCity: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172033",
  },

  selectedAirportName: {
    fontSize: 12,
    color: "#6E7685",
    marginTop: 2,
    lineHeight: 17,
  },

  terminalText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4D6FAE",
    marginTop: 4,
  },

  arrow: {
    fontSize: 22,
    color: "#667085",
    marginLeft: 8,
  },

  airportList: {
    marginTop: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  searchInput: {
    height: 46,
    borderWidth: 1,
    borderColor: "#E2E6ED",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#172033",
    backgroundColor: "#F8F9FB",
    marginBottom: 8,
  },

  airportOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F1F4",
  },

  optionCode: {
    width: 48,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  optionCodeText: {
    fontSize: 12,
    fontWeight: "800",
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
    fontSize: 11,
    color: "#727B8B",
    marginTop: 2,
    lineHeight: 15,
  },

  noResult: {
    textAlign: "center",
    color: "#7A8190",
    paddingVertical: 15,
    fontSize: 13,
  },

  quickCard: {
    backgroundColor: "#EAF2FF",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  quickIconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  quickIcon: {
    fontSize: 22,
  },

  quickText: {
    flex: 1,
  },

  quickTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#172033",
  },

  quickDescription: {
    fontSize: 12,
    color: "#647084",
    lineHeight: 17,
    marginTop: 3,
  },

  guideHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  guideTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#172033",
  },

  guideCount: {
    fontSize: 12,
    color: "#737B8A",
  },

  guideCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#EEF0F4",
  },

  guideCardExpanded: {
    borderColor: "#D8E5FA",
  },

  guideIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#F3F6FA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  guideIcon: {
    fontSize: 22,
  },

  guideContent: {
    flex: 1,
  },

  guideTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#172033",
  },

  cardArrow: {
    fontSize: 22,
    color: "#6D7685",
    marginLeft: 8,
  },

  cardShort: {
    fontSize: 12,
    color: "#727B8B",
    lineHeight: 17,
    marginTop: 3,
    paddingRight: 8,
  },

  detailsBox: {
    backgroundColor: "#F7F9FC",
    borderRadius: 11,
    padding: 11,
    marginTop: 11,
  },

  detailsText: {
    fontSize: 12,
    lineHeight: 18,
    color: "#525C6C",
  },

  helpCard: {
    marginTop: 10,
    backgroundColor: "#FFF7E8",
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  helpIcon: {
    fontSize: 23,
    marginRight: 11,
  },

  helpContent: {
    flex: 1,
  },

  helpTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#5E451A",
  },

  helpText: {
    fontSize: 12,
    lineHeight: 17,
    color: "#806B44",
    marginTop: 2,
  },

  helpArrow: {
    fontSize: 24,
    color: "#806B44",
    marginLeft: 8,
  },

  footerText: {
    textAlign: "center",
    color: "#9AA1AE",
    fontSize: 11,
    marginTop: 25,
  },
});