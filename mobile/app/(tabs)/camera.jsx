import React, {
  useRef,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from "react-native";

import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

import * as FileSystem from "expo-file-system/legacy";


/* ================================================= */
/* CAMERA SCREEN                                     */
/* ================================================= */

export default function CameraScreen() {

  /* ================================================
     CAMERA REFERENCE
  ================================================= */

  const cameraRef =
    useRef(null);


  /* ================================================
     CAMERA PERMISSION
  ================================================= */

  const [
    permission,
    requestPermission,
  ] = useCameraPermissions();


  /* ================================================
     CAPTURED PHOTO
  ================================================= */

  const [photoUri, setPhotoUri] =
    useState(null);


  /* ================================================
     DOCUMENT TYPE
  ================================================= */

  const params =
    useLocalSearchParams();


  const documentType =
    typeof params.documentType === "string"
      ? params.documentType
      : "Travel Document";


  /* ================================================
     CHECK PERMISSION
  ================================================= */

  if (!permission) {

    return (

      <View
        style={styles.centerContainer}
      >

        <Text
          style={styles.loadingText}
        >
          Checking camera permission...
        </Text>

      </View>

    );

  }


  /* ================================================
     PERMISSION NOT GRANTED
  ================================================= */

  if (!permission.granted) {

    return (

      <View
        style={styles.centerContainer}
      >

        <Text
          style={styles.permissionIcon}
        >
          📷
        </Text>


        <Text
          style={styles.permissionTitle}
        >
          Camera Permission Required
        </Text>


        <Text
          style={styles.permissionText}
        >
          SafarSaathi needs camera access
          to capture your travel documents.
        </Text>


        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >

          <Text
            style={styles.permissionButtonText}
          >
            Allow Camera
          </Text>

        </TouchableOpacity>


        <TouchableOpacity
          style={styles.backPermissionButton}
          onPress={() => router.back()}
        >

          <Text
            style={styles.backPermissionText}
          >
            Go Back
          </Text>

        </TouchableOpacity>

      </View>

    );

  }


  /* ================================================
     TAKE PHOTO
  ================================================= */

  const takePhoto = async () => {

    try {

      if (!cameraRef.current) {

        Alert.alert(
          "Camera Error",
          "Camera is not ready yet."
        );

        return;

      }


      const photo =
        await cameraRef.current.takePictureAsync();


      if (photo?.uri) {

        setPhotoUri(photo.uri);

        console.log(
          "Photo captured:",
          photo.uri
        );

      }

    } catch (error) {

      console.log(
        "Camera error:",
        error
      );


      Alert.alert(
        "Camera Error",
        "Could not capture the document."
      );

    }

  };


  /* ================================================
     RETAKE PHOTO
  ================================================= */

  const retakePhoto = () => {

    setPhotoUri(null);

  };


  /* ================================================
     CONVERT WEB IMAGE TO DATA URL
  ================================================= */

  const convertImageToDataUrl = async (
    uri
  ) => {

    const response =
      await fetch(uri);

    const blob =
      await response.blob();


    return await new Promise(
      (resolve, reject) => {

        const reader =
          new FileReader();


        reader.onloadend = () => {

          if (
            typeof reader.result ===
            "string"
          ) {

            resolve(reader.result);

          } else {

            reject(
              new Error(
                "Could not convert image."
              )
            );

          }

        };


        reader.onerror = () => {

          reject(
            new Error(
              "Could not read image."
            )
          );

        };


        reader.readAsDataURL(blob);

      }
    );

  };


  /* ================================================
     SAVE DOCUMENT
  ================================================= */

  const saveDocument = async () => {

    if (!photoUri) {

      Alert.alert(
        "No Photo",
        "Please capture the document first."
      );

      return;

    }


    try {

      /* ==========================================
         GET EXISTING DOCUMENTS
      ========================================== */

      const savedDocuments =
        await AsyncStorage.getItem(
          "safarsaathi_documents"
        );


      const documents =
        savedDocuments
          ? JSON.parse(savedDocuments)
          : [];


      /* ==========================================
         CREATE ID
      ========================================== */

      const documentId =
        Date.now().toString();


      /* ==========================================
         SAVE PHOTO
      ========================================== */

      let savedUri = photoUri;


      /*
        WEB
        ------------------------------------------
        On web we convert the camera image into
        a Base64/Data URL.

        This is important because a temporary
        blob URL may stop working later.
      */

      if (Platform.OS === "web") {

        savedUri =
          await convertImageToDataUrl(
            photoUri
          );

      }


      /*
        ANDROID / IOS
        ------------------------------------------
        On mobile we copy the camera image into
        permanent application storage.
      */

      else {

        const fileName =
          `safarsaathi_${documentId}.jpg`;


        const permanentUri =
          `${FileSystem.documentDirectory}${fileName}`;


        await FileSystem.copyAsync({

          from: photoUri,

          to: permanentUri,

        });


        savedUri =
          permanentUri;

      }


      /* ==========================================
         CREATE DOCUMENT
      ========================================== */

      const newDocument = {

        id: documentId,

        type: documentType,

        uri: savedUri,

        createdAt:
          new Date().toISOString(),

      };


      /* ==========================================
         ADD DOCUMENT TO ARRAY
      ========================================== */

      documents.push(
        newDocument
      );


      /* ==========================================
         SAVE TO ASYNC STORAGE
      ========================================== */

      await AsyncStorage.setItem(

        "safarsaathi_documents",

        JSON.stringify(documents)

      );


      console.log(
        "Document saved successfully:",
        newDocument
      );


      /* ==========================================
         SUCCESS
      ========================================== */

      Alert.alert(

        "Document Saved 🎉",

        `${documentType} has been saved successfully.`,

        [

          {
            text: "OK",

            onPress: () => {

              router.replace(
                "/documents"
              );

            },

          },

        ]

      );


    } catch (error) {

      console.log(
        "Save document error:",
        error
      );


      Alert.alert(

        "Save Error",

        "Could not save the document."

      );

    }

  };


  /* ================================================
     PHOTO PREVIEW
  ================================================= */

  if (photoUri) {

    return (

      <View
        style={styles.previewContainer}
      >

        {/* ================= HEADER ================= */}

        <View
          style={styles.previewHeader}
        >

          <TouchableOpacity
            onPress={() =>
              setPhotoUri(null)
            }
            style={styles.headerBackButton}
          >

            <Text
              style={styles.headerBackText}
            >
              ←
            </Text>

          </TouchableOpacity>


          <Text
            style={styles.previewTitle}
          >
            Preview Document
          </Text>

        </View>


        {/* ================= PHOTO ================= */}

        <View
          style={styles.imageContainer}
        >

          <Image
            source={{
              uri: photoUri,
            }}
            style={styles.previewImage}
            resizeMode="contain"
          />

        </View>


        {/* ================= DOCUMENT TYPE ================= */}

        <Text
          style={styles.previewDocumentType}
        >
          {documentType}
        </Text>


        <Text
          style={styles.previewDescription}
        >
          Check your document before saving.
        </Text>


        {/* ================= BUTTONS ================= */}

        <View
          style={styles.previewButtons}
        >

          <TouchableOpacity
            style={styles.retakeButton}
            onPress={retakePhoto}
          >

            <Text
              style={styles.retakeText}
            >
              Retake
            </Text>

          </TouchableOpacity>


          <TouchableOpacity
            style={styles.saveButton}
            onPress={saveDocument}
          >

            <Text
              style={styles.saveText}
            >
              Save Document
            </Text>

          </TouchableOpacity>

        </View>

      </View>

    );

  }


  /* ================================================
     CAMERA SCREEN
  ================================================= */

  return (

    <View
      style={styles.container}
    >

      {/* ================= CAMERA ================= */}

      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing="back"
      />


      {/* ================= OVERLAY ================= */}

      <View
        style={styles.overlay}
        pointerEvents="none"
      >

        {/* TOP TITLE */}

        <View
          style={styles.topArea}
        >

          <Text
            style={styles.cameraTitle}
          >
            SafarSaathi Camera
          </Text>


          <Text
            style={styles.documentTitle}
          >
            Capture {documentType}
          </Text>

        </View>


        {/* DOCUMENT FRAME */}

        <View
          style={styles.documentFrame}
        />

      </View>


      {/* ================= BACK BUTTON ================= */}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() =>
          router.back()
        }
      >

        <Text
          style={styles.backButtonText}
        >
          ←
        </Text>

      </TouchableOpacity>


      {/* ================= INSTRUCTION ================= */}

      <View
        style={styles.instructionContainer}
      >

        <Text
          style={styles.instructionText}
        >
          Place your document inside the frame
        </Text>

      </View>


      {/* ================= BOTTOM CONTROLS ================= */}

      <View
        style={styles.bottomControls}
      >

        {/* DOCUMENT BUTTON */}

        <TouchableOpacity
          style={styles.smallButton}
          onPress={() =>
            router.push("/documents")
          }
        >

          <Text
            style={styles.controlText}
          >
            📄
          </Text>

        </TouchableOpacity>


        {/* CAMERA BUTTON */}

        <TouchableOpacity
          style={styles.captureOuter}
          onPress={takePhoto}
        >

          <View
            style={styles.captureInner}
          />

        </TouchableOpacity>


        {/* INFO BUTTON */}

        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => {

            Alert.alert(

              "Travel Document",

              `You are capturing: ${documentType}`

            );

          }}
        >

          <Text
            style={styles.controlText}
          >
            ℹ️
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}


/* ================================================= */
/* STYLES                                            */
/* ================================================= */

const styles = StyleSheet.create({

  /* ================= MAIN ================= */

  container: {
    flex: 1,

    backgroundColor: "#000000",

    justifyContent: "flex-end",
  },


  /* ================= CENTER ================= */

  centerContainer: {
    flex: 1,

    backgroundColor: "#F7F9FC",

    alignItems: "center",

    justifyContent: "center",

    padding: 30,
  },


  loadingText: {
    fontSize: 16,

    color: "#6B7280",
  },


  /* ================= PERMISSION ================= */

  permissionIcon: {
    fontSize: 55,

    marginBottom: 20,
  },


  permissionTitle: {
    fontSize: 22,

    fontWeight: "700",

    color: "#123B6D",

    textAlign: "center",
  },


  permissionText: {
    fontSize: 15,

    color: "#6B7280",

    textAlign: "center",

    marginTop: 10,

    lineHeight: 22,
  },


  permissionButton: {
    backgroundColor: "#123B6D",

    paddingHorizontal: 30,

    paddingVertical: 14,

    borderRadius: 12,

    marginTop: 25,
  },


  permissionButtonText: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },


  backPermissionButton: {
    marginTop: 15,

    padding: 10,
  },


  backPermissionText: {
    color: "#123B6D",

    fontSize: 15,

    fontWeight: "600",
  },


  /* ================= OVERLAY ================= */

  overlay: {
    ...StyleSheet.absoluteFillObject,

    justifyContent: "space-between",

    alignItems: "center",
  },


  topArea: {
    width: "100%",

    alignItems: "center",

    paddingTop: 45,
  },


  cameraTitle: {
    color: "#FFFFFF",

    fontSize: 25,

    fontWeight: "700",

    textShadowColor: "#000000",

    textShadowOffset: {
      width: 1,

      height: 1,
    },

    textShadowRadius: 4,
  },


  documentTitle: {
    color: "#FFFFFF",

    fontSize: 17,

    fontWeight: "600",

    marginTop: 8,
  },


  /* ================= DOCUMENT FRAME ================= */

  documentFrame: {
    width: "82%",

    height: 250,

    borderWidth: 3,

    borderColor: "#FFFFFF",

    borderRadius: 18,

    backgroundColor: "transparent",
  },


  /* ================= BACK ================= */

  backButton: {
    position: "absolute",

    top: 42,

    left: 20,

    width: 45,

    height: 45,

    borderRadius: 23,

    backgroundColor:
      "rgba(0,0,0,0.5)",

    alignItems: "center",

    justifyContent: "center",
  },


  backButtonText: {
    color: "#FFFFFF",

    fontSize: 30,
  },


  /* ================= INSTRUCTION ================= */

  instructionContainer: {
    position: "absolute",

    bottom: 155,

    width: "100%",

    alignItems: "center",
  },


  instructionText: {
    color: "#FFFFFF",

    fontSize: 14,

    textAlign: "center",

    backgroundColor:
      "rgba(0,0,0,0.5)",

    paddingHorizontal: 15,

    paddingVertical: 8,

    borderRadius: 20,
  },


  /* ================= BOTTOM CONTROLS ================= */

  bottomControls: {
    height: 125,

    width: "100%",

    backgroundColor:
      "rgba(0,0,0,0.55)",

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-around",

    paddingHorizontal: 25,
  },


  smallButton: {
    width: 60,

    height: 60,

    borderRadius: 30,

    backgroundColor:
      "rgba(255,255,255,0.75)",

    alignItems: "center",

    justifyContent: "center",
  },


  controlText: {
    fontSize: 25,
  },


  /* ================= CAPTURE ================= */

  captureOuter: {
    width: 82,

    height: 82,

    borderRadius: 41,

    borderWidth: 5,

    borderColor: "#FFFFFF",

    alignItems: "center",

    justifyContent: "center",
  },


  captureInner: {
    width: 64,

    height: 64,

    borderRadius: 32,

    backgroundColor: "#123B6D",
  },


  /* ================= PREVIEW ================= */

  previewContainer: {
    flex: 1,

    backgroundColor: "#F7F9FC",
  },


  previewHeader: {
    height: 75,

    backgroundColor: "#FFFFFF",

    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: 20,

    borderBottomWidth: 1,

    borderBottomColor: "#E5E7EB",
  },


  headerBackButton: {
    width: 40,

    height: 40,

    justifyContent: "center",

    alignItems: "center",

    marginRight: 10,
  },


  headerBackText: {
    fontSize: 30,

    color: "#123B6D",
  },


  previewTitle: {
    fontSize: 20,

    fontWeight: "700",

    color: "#123B6D",
  },


  imageContainer: {
    flex: 1,

    backgroundColor: "#000000",

    justifyContent: "center",

    alignItems: "center",
  },


  previewImage: {
    width: "100%",

    height: "100%",
  },


  previewDocumentType: {
    fontSize: 20,

    fontWeight: "700",

    color: "#172033",

    textAlign: "center",

    marginTop: 15,
  },


  previewDescription: {
    fontSize: 14,

    color: "#6B7280",

    textAlign: "center",

    marginTop: 5,

    marginBottom: 15,
  },


  previewButtons: {
    flexDirection: "row",

    paddingHorizontal: 20,

    paddingBottom: 25,

    gap: 12,
  },


  retakeButton: {
    flex: 1,

    height: 52,

    borderRadius: 12,

    borderWidth: 1,

    borderColor: "#123B6D",

    alignItems: "center",

    justifyContent: "center",
  },


  retakeText: {
    color: "#123B6D",

    fontSize: 16,

    fontWeight: "700",
  },


  saveButton: {
    flex: 1,

    height: 52,

    borderRadius: 12,

    backgroundColor: "#123B6D",

    alignItems: "center",

    justifyContent: "center",
  },


  saveText: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "700",
  },

});