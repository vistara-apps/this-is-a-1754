import { useState, useCallback } from 'react';
import { ReverseGeocodeResponse } from '../types';

interface UseReverseGeocodeReturn {
  address: string | null;
  loading: boolean;
  error: string | null;
  getAddress: (lat: number, lon: number) => Promise<string>;
}

export const useReverseGeocode = (): UseReverseGeocodeReturn => {
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAddress = useCallback(async (lat: number, lon: number): Promise<string> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'PinPoint Share App',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to get address');
      }

      const data: ReverseGeocodeResponse = await response.json();
      const formattedAddress = data.display_name || 'Address not found';
      
      setAddress(formattedAddress);
      setLoading(false);
      return formattedAddress;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to get address';
      setError(errorMsg);
      setLoading(false);
      throw new Error(errorMsg);
    }
  }, []);

  return { address, loading, error, getAddress };
};