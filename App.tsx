import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BarcodeScannerScreen } from './screens/BarcodeScannerScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <BarcodeScannerScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,        // TÄRKEÄ!
    backgroundColor: "#000",
  },
});