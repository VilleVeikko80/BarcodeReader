import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { CameraView } from "expo-camera";
import { useCameraPermissionState } from "../hooks/useCameraPermission";
import { useBarcodeScanner } from "../hooks/useBarcodeScanner";

export function BarcodeScannerScreen() {
    const { permission, requestPermission } = useCameraPermissionState();
    const { lastResult, isScanning, handleBarCodeScanned, reset } = useBarcodeScanner();

    // 1. Permission = unknown → pyydä lupa
    if (permission === "unknown") {
        return (
            <View style={styles.centered}>
                <Text style={styles.infoText}>
                    Sovellus tarvitsee kameran käyttöoikeuden viivakoodin lukemiseen.
                </Text>
                <Button title="Pyydä kameran lupa" onPress={requestPermission} />
            </View>
        );
    }

    // 2. Permission = denied
    if (permission === "denied") {
        return (
            <View style={styles.centered}>
                <Text style={styles.infoText}>
                    Kameraoikeus on evätty. Salli kamera puhelimen asetuksista.
                </Text>
            </View>
        );
    }

    // 3. Permission = granted → varsinainen skanneri
    return (
        <View style={styles.container}>
            <View style={styles.cameraContainer}>
                <CameraView
                    style={styles.camera}
                    facing="back"
                    onBarcodeScanned={isScanning ? handleBarCodeScanned : undefined}
                    barcodeScannerSettings={{
                        barcodeTypes: ["ean13", "ean8"],
                    }}
                />
            </View>

            <View style={styles.resultContainer}>
                <Text style={styles.label}>Viimeisin viivakoodi:</Text>
                <Text style={styles.codeText}>
                    {lastResult ? lastResult.data : "Ei skannattua koodia"}
                </Text>

                {lastResult && (
                    <Button title="Skannaa uudelleen" onPress={reset} />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    container: {
        flex: 1,
        backgroundColor: "#000",
        padding: 12,
    },
    cameraContainer: {
        flex: 1,
        borderRadius: 12,
        overflow: "hidden",
        marginBottom: 16,
    },
    camera: {
        flex: 1,
    },
    resultContainer: {
        padding: 12,
        backgroundColor: "#111",
        borderRadius: 12,
    },
    label: {
        color: "#aaa",
        marginBottom: 4,
    },
    codeText: {
        color: "#fff",
        fontSize: 18,
        marginBottom: 8,
    },
    infoText: {
        textAlign: "center",
        marginBottom: 16,
        fontSize: 16,
    },
});
