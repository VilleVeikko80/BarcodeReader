import { useState } from "react";
import type { BarcodeScanningResult } from "expo-camera";


type BarcodeResult = {
    type: string
    data: string
}

export function useBarcodeScanner() {
    const [lastResult, setLastResult] = useState<BarcodeResult | null>(null)
    const [isScanning, setIsScanning] = useState(true)


    function handleBarCodeScanned(result: BarcodeScanningResult) {
        if (!isScanning) {
            return                  // jos skannaus on jo pysäytetty, ei tehdä mitään
        }
        setIsScanning(false)        // pysäytä heti lisäskannaukset

        setLastResult({
            type: result.type,
            data: result.data ?? ''
        })
    }

    function reset() {
        setLastResult(null)
        setIsScanning(true)
    }

    return {
        lastResult,
        isScanning,
        handleBarCodeScanned,
        reset
    }
}