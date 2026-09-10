import React, {
  useCallback,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  router,
  useFocusEffect,
} from "expo-router";


/* ================================================= */
/* DOCUMENT TYPE                                     */
/* ================================================= */




/* ================================================= */
/* MAIN SCREEN                                       */
/* ================================================= */

export default function DocumentsScreen() {

  const [documents, setDocuments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  /* ================================================
     LOAD SAVED DOCUMENTS
  ================================================= */

  const loadDocuments = async () => {

    try {

      setLoading(true);


      const savedDocuments =
        await AsyncStorage.getItem(
          "safarsaathi_documents"
        );


      if (savedDocuments) {

        const parsedDocuments =
          JSON.parse(savedDocuments);

        setDocuments(parsedDocuments);

        console.log(
          "Documents loaded:",
          parsedDocuments
        );

      } else {

        setDocuments([]);

      }

    } catch (error) {

      console.log(
        "Load documents error:",
        error
      );

      Alert.alert(
        "Error",
        "Could not load saved documents."
      );

    } finally {

      setLoading(false);

    }

  };


  /* ================================================
     LOAD EVERY TIME SCREEN OPENS
  ================================================= */

  useFocusEffect(
    useCallback(() => {

      loadDocuments();

    }, [])
  );


  /* ================================================
     OPEN CAMERA
  ================================================= */

  const openCamera = (
    documentType
  ) => {

    router.push({
      pathname: "/camera",

      params: {
        documentType: documentType,
      },

    });

  };


  /* ================================================
     DELETE DOCUMENT
  ================================================= */

  const deleteDocument = async (
    id
  ) => {

    try {

      const updatedDocuments =
        documents.filter(
          (document) =>
            document.id !== id
        );


      await AsyncStorage.setItem(
        "safarsaathi_documents",
        JSON.stringify(updatedDocuments)
      );


      setDocuments(updatedDocuments);


      Alert.alert(
        "Deleted",
        "Document deleted successfully."
      );


    } catch (error) {

      console.log(
        "Delete document error:",
        error
      );


      Alert.alert(
        "Error",
        "Could not delete the document."
      );

    }

  };


  /* ================================================
     CONFIRM DELETE
  ================================================= */

  const confirmDelete = (
    id
  ) => {

    Alert.alert(

      "Delete Document",

      "Are you sure you want to delete this document?",

      [

        {
          text: "Cancel",
          style: "cancel",
        },

        {
          text: "Delete",

          style: "destructive",

          onPress: () =>
            deleteDocument(id),
        },

      ]

    );

  };


  /* ================================================
     SCREEN
  ================================================= */

  return (

    <View style={styles.container}>

      {/* ============================================
          HEADER
      ============================================= */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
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
            Manage your travel documents
          </Text>

        </View>

      </View>


      {/* ============================================
          CONTENT
      ============================================= */}

      <ScrollView
        contentContainerStyle={
          styles.content
        }
      >

        {/* ==========================================
            ADD DOCUMENT
        ========================================== */}

        <Text style={styles.sectionTitle}>
          Add Document
        </Text>


        {/* PASSPORT */}

        <TouchableOpacity
          style={styles.documentButton}
          onPress={() =>
            openCamera("Passport")
          }
          activeOpacity={0.8}
        >

          <Text style={styles.documentIcon}>
            🛂
          </Text>


          <View style={styles.documentInfo}>

            <Text style={styles.documentTitle}>
              Passport
            </Text>

            <Text
              style={styles.documentDescription}
            >
              Capture passport with camera
            </Text>

          </View>


          <Text style={styles.arrow}>
            →
          </Text>

        </TouchableOpacity>


        {/* ID CARD */}

        <TouchableOpacity
          style={styles.documentButton}
          onPress={() =>
            openCamera("ID Card")
          }
          activeOpacity={0.8}
        >

          <Text style={styles.documentIcon}>
            🪪
          </Text>


          <View style={styles.documentInfo}>

            <Text style={styles.documentTitle}>
              ID Card
            </Text>

            <Text
              style={styles.documentDescription}
            >
              Capture ID card with camera
            </Text>

          </View>


          <Text style={styles.arrow}>
            →
          </Text>

        </TouchableOpacity>


        {/* ==========================================
            SAVED DOCUMENTS
        ========================================== */}

        <Text style={styles.sectionTitle}>
          Saved Documents
        </Text>


        {/* LOADING */}

        {loading ? (

          <View style={styles.loadingCard}>

            <ActivityIndicator
              size="large"
              color="#123B6D"
            />

            <Text style={styles.loadingText}>
              Loading documents...
            </Text>

          </View>

        ) : documents.length === 0 ? (

          /* ========================================
             NO DOCUMENTS
          ======================================== */

          <View style={styles.emptyCard}>

            <Text style={styles.emptyIcon}>
              📄
            </Text>


            <Text style={styles.emptyTitle}>
              No documents saved
            </Text>


            <Text style={styles.emptyText}>
              Capture your passport or ID card
              and it will appear here.
            </Text>

          </View>

        ) : (

          /* ========================================
             SAVED DOCUMENTS LIST
          ======================================== */

          documents.map((document) => (

            <View
              key={document.id}
              style={styles.savedCard}
            >

              {/* IMAGE */}

              <Image
                source={{
                  uri: document.uri,
                }}
                style={styles.documentImage}
                resizeMode="cover"
              />


              {/* INFORMATION */}

              <View style={styles.savedInfo}>

                <Text style={styles.savedTitle}>
                  {document.type}
                </Text>


                <Text style={styles.savedDate}>
                  Saved successfully
                </Text>


                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() =>
                    confirmDelete(
                      document.id
                    )
                  }
                >

                  <Text style={styles.deleteText}>
                    Delete
                  </Text>

                </TouchableOpacity>

              </View>

            </View>

          ))

        )}

      </ScrollView>

    </View>

  );

}


/* ================================================= */
/* STYLES                                            */
/* ================================================= */

const styles = StyleSheet.create({

  /* ================================================
     MAIN
  ================================================= */

  container: {
    flex: 1,

    backgroundColor: "#F7F9FC",
  },


  /* ================================================
     HEADER
  ================================================= */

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

    justifyContent: "center",

    alignItems: "center",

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


  /* ================================================
     CONTENT
  ================================================= */

  content: {
    padding: 20,

    paddingBottom: 40,
  },


  sectionTitle: {
    fontSize: 21,

    fontWeight: "700",

    color: "#172033",

    marginTop: 8,

    marginBottom: 14,
  },


  /* ================================================
     ADD DOCUMENT BUTTON
  ================================================= */

  documentButton: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 18,

    marginBottom: 14,

    flexDirection: "row",

    alignItems: "center",

    elevation: 2,
  },


  documentIcon: {
    fontSize: 32,

    marginRight: 15,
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

    marginTop: 4,
  },


  arrow: {
    fontSize: 25,

    color: "#123B6D",
  },


  /* ================================================
     LOADING
  ================================================= */

  loadingCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 35,

    alignItems: "center",

    justifyContent: "center",
  },


  loadingText: {
    fontSize: 14,

    color: "#6B7280",

    marginTop: 12,
  },


  /* ================================================
     EMPTY
  ================================================= */

  emptyCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 30,

    alignItems: "center",
  },


  emptyIcon: {
    fontSize: 45,

    marginBottom: 10,
  },


  emptyTitle: {
    fontSize: 18,

    fontWeight: "700",

    color: "#172033",
  },


  emptyText: {
    fontSize: 14,

    color: "#6B7280",

    textAlign: "center",

    marginTop: 7,

    lineHeight: 20,
  },


  /* ================================================
     SAVED DOCUMENT
  ================================================= */

  savedCard: {
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 12,

    marginBottom: 16,

    flexDirection: "row",

    elevation: 2,
  },


  documentImage: {
    width: 120,

    height: 90,

    borderRadius: 10,

    backgroundColor: "#E5E7EB",
  },


  savedInfo: {
    flex: 1,

    paddingLeft: 14,

    justifyContent: "center",
  },


  savedTitle: {
    fontSize: 17,

    fontWeight: "700",

    color: "#172033",
  },


  savedDate: {
    fontSize: 13,

    color: "#6B7280",

    marginTop: 4,
  },


  /* ================================================
     DELETE
  ================================================= */

  deleteButton: {
    alignSelf: "flex-start",

    marginTop: 8,

    paddingHorizontal: 12,

    paddingVertical: 6,

    borderRadius: 8,

    backgroundColor: "#FEE2E2",
  },


  deleteText: {
    color: "#B91C1C",

    fontSize: 13,

    fontWeight: "600",
  },

});