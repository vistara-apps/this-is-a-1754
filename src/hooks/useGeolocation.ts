import { useState, useCallback } from 'react';
import { GeolocationCoords } from '../types';

interface UseGeolocationReturn {
  coords: GeolocationCoords | null;
  loading: boolean;
  error: string | null;
  getCurrentLocation: () => Promise<GeolocationCoords>;
}

export const useGeolocation = (): UseGeolocationReturn => {
  const [coords, setCoords] = useState<GeolocationCoords | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentLocation = useCallback((): Promise<GeolocationCoords> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const errorMsg = 'Geolocation is not supported by this browser';
        setError(errorMsg);
        reject(new Error(errorMsg));
        return;
      }

      setLoading(true);
      setError(null);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newCoords: GeolocationCoords = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          };
          setCoords(newCoords);
          setLoading(false);
          resolve(newCoords);
        },
        (error) => {
          let errorMsg = 'Failed to get location';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMsg = 'Location access denied by user';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMsg = 'Location information unavailable';
              break;
            case error.TIMEOUT:
              errorMsg = 'Location request timed out';
              break;
          }
          setError(errorMsg);
          setLoading(false);
          reject(new Error(errorMsg));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }, []);

  return { coords, loading, error, getCurrentLocation };
};