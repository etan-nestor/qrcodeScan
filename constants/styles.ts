import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { width, height } = Dimensions.get('window');

export const globalStyles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenContainer: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Shadows
  shadowSm: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  shadowMd: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  shadowLg: {
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },

  // Text
  textHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  textSubheading: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  textBody: {
    fontSize: 16,
    color: colors.text,
  },
  textCaption: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  // Buttons
  button: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
  },
  buttonDanger: {
    backgroundColor: colors.error,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },

  // Cards
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    width: '100%',
  },

  // Inputs
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },

  // Utility
  fullWidth: {
    width: '100%',
  },
  fullHeight: {
    height: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});


export const scannerStyles = StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  // Scanner
  scannerContainer: {
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  scanner: {
    flex: 1,
  },

  // Overlay
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  edge: {
    width: 50,
    height: 50,
    borderColor: colors.secondary,
    position: 'absolute',
  },
  edgeLeftTop: {
    borderLeftWidth: 4,
    borderTopWidth: 4,
    top: 0,
    left: 0,
    borderTopLeftRadius: 20,
  },
  edgeRightTop: {
    borderRightWidth: 4,
    borderTopWidth: 4,
    top: 0,
    right: 0,
    borderTopRightRadius: 20,
  },
  edgeLeftBottom: {
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    bottom: 0,
    left: 0,
    borderBottomLeftRadius: 20,
  },
  edgeRightBottom: {
    borderRightWidth: 4,
    borderBottomWidth: 4,
    bottom: 0,
    right: 0,
    borderBottomRightRadius: 20,
  },
  roundButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  buttonStop: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
  },
 
  controlButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
 
  galleryButton: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
  },
  scanLine: {
    height: 2,
    width: '100%',
    backgroundColor: colors.secondary,
    marginVertical: 20,
  },

  // Placeholder
  placeholder: {
    width: width * 0.8,
    height: width * 0.8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  placeholderText: {
    marginTop: 20,
    color: colors.textSecondary,
    fontSize: 16,
  },

  // Résultats
  resultContainer: {
    marginTop: 30,
    width: '100%',
    maxHeight: 0,
    overflow: 'hidden',
    backgroundColor: colors.white,
    borderRadius: 15,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  resultVisible: {
    maxHeight: 200,
    padding: 20,
  },
  resultContent: {
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: colors.text,
  },
  resultData: {
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 14,
  },

  // Boutons
  buttonsContainer: {
    marginTop: 30,
    width: '100%',
  },
  button: {
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  startButton: {
    backgroundColor: colors.secondary,
  },

  cameraToggleButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    // backgroundColor: colors.primaryLight,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
  },
});