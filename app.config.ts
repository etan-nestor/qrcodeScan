export default {
    expo: {
      name: "qrcodevalidator",
      slug: "qrcodevalidator",
      version: "1.0.0",
      orientation: "portrait",
      icon: "./assets/images/icon.png",
      scheme: "qrcodevalidator",
      userInterfaceStyle: "automatic",
      newArchEnabled: true,
      extra: {
        privateKey: process.env.PRIVATE_KEY, // Votre variable d'environnement
      },
      ios: {
        supportsTablet: true
      },
      android: {
        navigationBar: {
          backgroundColor: "#6A3029",
          visible: true,
          barStyle: "light"
        },
        adaptiveIcon: {
          foregroundImage: "./assets/images/adaptive-icon.png",
          backgroundColor: "#ffffff"
        },
        edgeToEdgeEnabled: true
      },
      web: {
        bundler: "metro",
        output: "static",
        favicon: "./assets/images/favicon.png"
      },
      plugins: [
        "expo-router",
        [
          "expo-splash-screen",
          {
            image: "./assets/images/splash-icon.png",
            imageWidth: 200,
            resizeMode: "contain",
            backgroundColor: "#ffffff"
          }
        ],
        [
          "expo-camera",
          {
            cameraPermission: "Allow $(PRODUCT_NAME) to access your camera",
            microphonePermission: "Allow $(PRODUCT_NAME) to access your microphone",
            recordAudioAndroid: true
          }
        ],
        [
          "expo-barcode-scanner",
          {
            cameraPermission: "Allow $(PRODUCT_NAME) to access camera for scanning QR codes."
          }
        ]
      ],
      experiments: {
        typedRoutes: true
      }
    }
  };