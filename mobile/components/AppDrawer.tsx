import React from "react";

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

type AppDrawerProps = {
  visible: boolean;
  onClose: () => void;
};

export default function AppDrawer({
  visible,
  onClose,
}: AppDrawerProps) {

  const openPage = (path: string) => {
    onClose();

    router.push(path as any);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >

      <View style={styles.container}>

        {/* Drawer */}

        <View style={styles.drawer}>

          {/* Logo */}

          <View style={styles.logoContainer}>

            <Text style={styles.logoIcon}>
              ✈️
            </Text>

            <Text style={styles.logoText}>
              SafarSaathi
            </Text>

          </View>


          {/* Close */}

          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
          >
            <Text style={styles.closeText}>
              ×
            </Text>
          </TouchableOpacity>


          {/* MAIN */}

          <Text style={styles.sectionTitle}>
            MAIN
          </Text>

          <DrawerItem
            icon="🏠"
            title="Home"
            onPress={() => openPage("/(tabs)")}
          />

          <DrawerItem
            icon="✈️"
            title="Search Flights"
            onPress={() => openPage("/(tabs)/flights")}
          />

          <DrawerItem
            icon="🎫"
            title="My Trips"
            onPress={() => openPage("/(tabs)/trips")}
          />


          {/* TRAVEL */}

          <Text style={styles.sectionTitle}>
            TRAVEL
          </Text>

          <DrawerItem
            icon="👥"
            title="Passengers"
            onPress={() => openPage("/(tabs)/passengers")}
          />

          <DrawerItem
            icon="🧭"
            title="Airport Guide"
            onPress={() => openPage("/airport-guide")}
          />

          <DrawerItem
            icon="🗺️"
            title="Airport Map"
            onPress={() => openPage("/airport-map")}
          />


          {/* ACCOUNT */}

          <Text style={styles.sectionTitle}>
            ACCOUNT
          </Text>

          <DrawerItem
            icon="👤"
            title="Profile"
            onPress={() => openPage("/(tabs)/profile")}
          />

          <DrawerItem
            icon="⚙️"
            title="Settings"
            onPress={() => {
              onClose();
              console.log("Settings selected");
            }}
          />


          {/* Divider */}

          <View style={styles.divider} />


          {/* Logout */}

          <DrawerItem
            icon="🚪"
            title="Logout"
            onPress={() => {
              onClose();
              console.log("Logout selected");
            }}
          />

        </View>


        {/* Outside area */}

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

type DrawerItemProps = {
  icon: string;
  title: string;
  onPress: () => void;
};

function DrawerItem({
  icon,
  title,
  onPress,
}: DrawerItemProps) {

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


  /* LOGO */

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


  /* CLOSE */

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


  /* SECTION */

  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",

    color: "#9CA3AF",

    marginTop: 20,
    marginBottom: 6,

    letterSpacing: 1,
  },


  /* ITEM */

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


  /* DIVIDER */

  divider: {
    height: 1,

    backgroundColor: "#E5E7EB",

    marginVertical: 18,
  },

});