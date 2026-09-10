import React from "react";

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";



export default function AppDrawer({
  visible,
  onClose,
}) {

  const openPage = (path) => {
    onClose();

    router.push(path);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >

      <View style={styles.container}>

        {/* ================= DRAWER ================= */}

        <View style={styles.drawer}>

          {/* ================= LOGO ================= */}

          <View style={styles.logoContainer}>

            <Text style={styles.logoIcon}>
              ✈️
            </Text>

            <Text style={styles.logoText}>
              SafarSaathi
            </Text>

          </View>


          {/* ================= CLOSE ================= */}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
          >

            <Text style={styles.closeText}>
              ×
            </Text>

          </TouchableOpacity>


          {/* ================= MAIN ================= */}

          <Text style={styles.sectionTitle}>
            MAIN
          </Text>


          <DrawerItem
            icon="🏠"
            title="Home"
            onPress={() =>
              openPage("/(tabs)")
            }
          />


          <DrawerItem
            icon="✈️"
            title="Search Flights"
            onPress={() =>
              openPage("/(tabs)/flights")
            }
          />


          <DrawerItem
            icon="🎫"
            title="My Trips"
            onPress={() =>
              openPage("/(tabs)/trips")
            }
          />


          {/* ================= TRAVEL ================= */}

          <Text style={styles.sectionTitle}>
            TRAVEL
          </Text>


          {/* PASSENGERS */}

          <DrawerItem
            icon="👥"
            title="Passengers"
            onPress={() =>
              openPage("/(tabs)/passengers")
            }
          />


          {/* DOCUMENTS */}

          <DrawerItem
            icon="📄"
            title="Documents"
            onPress={() =>
              openPage("/(tabs)/documents")
            }
          />


          {/* CAMERA */}

          <DrawerItem
            icon="📷"
            title="Camera"
            onPress={() =>
              openPage("/(tabs)/camera")
            }
          />


          {/* AIRPORT GUIDE */}

          <DrawerItem
            icon="🧭"
            title="Airport Guide"
            onPress={() =>
              openPage("/airport-guide")
            }
          />


          {/* AIRPORT MAP */}

          <DrawerItem
            icon="🗺️"
            title="Airport Map"
            onPress={() =>
              openPage("/airport-map")
            }
          />


          {/* ================= ACCOUNT ================= */}

          <Text style={styles.sectionTitle}>
            ACCOUNT
          </Text>


          <DrawerItem
            icon="👤"
            title="Profile"
            onPress={() =>
              openPage("/(tabs)/profile")
            }
          />

<DrawerItem
  icon="⚙️"
  title="Settings"
  onPress={() => {
    onClose();
    router.push("/settings");
  }}
/>


          {/* ================= DIVIDER ================= */}

          <View style={styles.divider} />


          {/* ================= LOGOUT ================= */}

          <DrawerItem
            icon="🚪"
            title="Logout"
            onPress={() => {

              onClose();

              console.log(
                "Logout selected"
              );

            }}
          />

        </View>


        {/* ================= OUTSIDE AREA ================= */}

        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={onClose}
        />

      </View>

    </Modal>
  );
}


/* ================================================= */
/* DRAWER ITEM                                       */
/* ================================================= */




function DrawerItem({
  icon,
  title,
  onPress,
}) {

  return (

    <TouchableOpacity
      style={styles.item}
      onPress={onPress}
      activeOpacity={0.7}
    >

      <Text style={styles.itemIcon}>
        {icon}
      </Text>


      <Text style={styles.itemText}>
        {title}
      </Text>

    </TouchableOpacity>

  );
}


/* ================================================= */
/* STYLES                                            */
/* ================================================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,

    flexDirection: "row",
  },


  drawer: {
    width: "78%",

    backgroundColor: "#FFFFFF",

    paddingHorizontal: 22,

    paddingTop: 55,

    elevation: 10,

    shadowColor: "#000",

    shadowOpacity: 0.2,

    shadowRadius: 10,

    shadowOffset: {
      width: 3,

      height: 0,
    },
  },


  overlay: {
    flex: 1,

    backgroundColor: "rgba(0,0,0,0.4)",
  },


  /* ================= LOGO ================= */

  logoContainer: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 20,
  },


  logoIcon: {
    fontSize: 27,

    marginRight: 8,
  },


  logoText: {
    fontSize: 22,

    fontWeight: "700",

    color: "#123B6D",
  },


  /* ================= CLOSE ================= */

  closeButton: {
    position: "absolute",

    right: 15,

    top: 48,

    width: 40,

    height: 40,

    alignItems: "center",

    justifyContent: "center",
  },


  closeText: {
    fontSize: 30,

    color: "#6B7280",
  },


  /* ================= SECTION ================= */

  sectionTitle: {
    fontSize: 11,

    fontWeight: "700",

    color: "#9CA3AF",

    marginTop: 20,

    marginBottom: 6,

    letterSpacing: 1,
  },


  /* ================= ITEM ================= */

  item: {
    flexDirection: "row",

    alignItems: "center",

    paddingVertical: 13,

    borderRadius: 10,
  },


  itemIcon: {
    fontSize: 21,

    width: 38,
  },


  itemText: {
    fontSize: 16,

    color: "#172033",

    fontWeight: "500",
  },


  /* ================= DIVIDER ================= */

  divider: {
    height: 1,

    backgroundColor: "#E5E7EB",

    marginVertical: 18,
  },

});