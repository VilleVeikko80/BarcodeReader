import { Camera } from 'expo-camera';
import { useState, useEffect } from 'react';

export type PermissionState = 'unknown' | 'granted' | 'denied';

export function useCameraPermissionState() {
    const [permission, setPermission] = useState<PermissionState>('unknown');

    // Tarkista lupa heti käynnistyksessä
    useEffect(() => {
        (async () => {
            const result = await Camera.getCameraPermissionsAsync();

            if (result.status === 'granted') {
                setPermission('granted');
            } else if (result.status === 'denied') {
                setPermission('denied');
            } else {
                setPermission('unknown');
            }
        })();
    }, []);

    // Pyydä lupaa käyttäjältä
    async function requestPermission() {
        const result = await Camera.requestCameraPermissionsAsync();

        if (result.status === 'granted') {
            setPermission('granted');
        } else if (result.status === 'denied') {
            setPermission('denied');
        } else {
            setPermission('unknown');
        }
    }

    return { permission, requestPermission };
}



