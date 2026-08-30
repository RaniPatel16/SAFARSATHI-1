import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { router } from "expo-router";


export default function DocumentsScreen() {

  // ========================================
  // OPEN CAMERA FOR SELECTED DOCUMENT
  // ========================================

  const openCamera = (documentType: string) => {

    router.push({
      pathname: "/(tabs)/camera",
      params: {
        documentType: documentType,
      },
    });

  };


  return (
    <View style={styles.container}>

      {/* ======================================== */}
      {/* HEADER */}
      {/* ======================================== */}

      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >

          <Text style={styles.backText}>
            ←
          </Text>

        </TouchableOpacity>


        <View>

          <Text style={styles.headerTitle}>
            Travel Documents
          </Text>

          <Text style={styles.headerSubtitle}>
            Capture your important travel documents
          </Text>

        </View>

      </View>


      {/* ======================================== */}
      {/* CONTENT */}
      {/* ======================================== */}

      <ScrollView
        contentContainerStyle={styles.content}
      >

        <Text style={styles.sectionTitle}>
          Add Document
        </Text>


        {/* ======================================== */}
        {/* PASSPORT */}
        {/* ======================================== */}

        <TouchableOpacity
          style={styles.documentCard}
          onPress={() => openCamera("Passport")}
        >

          <View style={styles.iconContainer}>

            <Text style={styles.icon}>
              🛂
            </Text>

          </View>


          <View style={styles.documentInfo}>

            <Text style={styles.documentTitle}>
              Passport
            </Text>

            <Text style={styles.documentDescription}>
              Capture your passport using the camera
            </Text>

          </View>


          <Text style={styles.arrow}>
            →
          </Text>

        </TouchableOpacity>


        {/* ======================================== */}
        {/* ID CARD */}
        {/* ======================================== */}

        <TouchableOpacity
          style={styles.documentCard}
          onPress={() => openCamera("ID Card")}
        >

          <View style={styles.iconContainer}>

            <Text style={styles.icon}>
              🪪
            </Text>

          </View>


          <View style={styles.documentInfo}>

            <Text style={styles.documentTitle}>
              ID Card
            </Text>

            <Text style={styles.documentDescription}>
              Capture your ID card using the camera
            </Text>

          </View>


          <Text style={styles.arrow}>
            →
          </Text>

        </TouchableOpacity>


        {/* ======================================== */}
        {/* INFORMATION */}
        {/* ======================================== */}

        <View style={styles.infoCard}>

          <Text style={styles.infoTitle}>
            📷 Travel Document Scanner
          </Text>

          <Text style={styles.infoText}>
            Use the SafarSaathi camera to capture
            important travel documents such as your
            passport or ID card.
          </Text>

        </View>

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
    backgroundColor: "#FFFFFF",

    paddingHorizontal: 20,

    paddingVertical: 18,

    flexDirection: "row",

    alignItems: "center",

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

    color: "#123B6D",
  },


  headerTitle: {
    fontSize: 21,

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


  sectionTitle: {
    fontSize: 21,

    fontWeight: "700",

    color: "#172033",

    marginBottom: 15,

    marginTop: 5,
  },


  /* ================= DOCUMENT CARD ================= */

  documentCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 15,

    flexDirection: "row",

    alignItems: "center",

    elevation: 2,
  },


  iconContainer: {
    width: 58,

    height: 58,

    borderRadius: 14,

    backgroundColor: "#EEF4FB",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 15,
  },


  icon: {
    fontSize: 29,
  },


  documentInfo: {
    flex: 1,
  },


  documentTitle: {
    fontSize: 18,

    fontWeight: "700",

    color: "#172033",
  },


  documentDescription: {
    fontSize: 13,

    color: "#6B7280",

    marginTop: 5,

    lineHeight: 18,
  },


  arrow: {
    fontSize: 26,

    color: "#123B6D",

    marginLeft: 10,
  },


  /* ================= INFORMATION ================= */

  infoCard: {
    backgroundColor: "#EAF2FA",

    borderRadius: 16,

    padding: 18,

    marginTop: 10,
  },


  infoTitle: {
    fontSize: 16,

    fontWeight: "700",

    color: "#123B6D",
  },


  infoText: {
    fontSize: 13,

    color: "#4B5563",

    marginTop: 8,

    lineHeight: 20,
  },

});