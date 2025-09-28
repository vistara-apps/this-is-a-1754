import { useState, useCallback } from 'react';
import QRCode from 'qrcode';

interface UseQRCodeReturn {
  qrDataUrl: string | null;
  loading: boolean;
  error: string | null;
  generateQR: (data: string) => Promise<string>;
}

export const useQRCode = (): UseQRCodeReturn => {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQR = useCallback(async (data: string): Promise<string> => {
    setLoading(true);
    setError(null);

    try {
      const dataUrl = await QRCode.toDataURL(data, {
        width: 300,
        margin: 2,
        color: {
          dark: '#1f2937',
          light: '#ffffff',
        },
        errorCorrectionLevel: 'M',
      });
      
      setQrDataUrl(dataUrl);
      setLoading(false);
      return dataUrl;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to generate QR code';
      setError(errorMsg);
      setLoading(false);
      throw new Error(errorMsg);
    }
  }, []);

  return { qrDataUrl, loading, error, generateQR };
};