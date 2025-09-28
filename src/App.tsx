import React, { useState } from 'react';
import { MapPin, Settings, Loader2 } from 'lucide-react';
import { Button } from './components/Button';
import { Input } from './components/Input';
import { QRDisplay } from './components/QRDisplay';
import { Timer } from './components/Timer';
import { ExpirySelector } from './components/ExpirySelector';
import { PremiumFeatures } from './components/PremiumFeatures';
import { useGeolocation } from './hooks/useGeolocation';
import { useReverseGeocode } from './hooks/useReverseGeocode';
import { useQRCode } from './hooks/useQRCode';
import { saveLocationShare, generateShareId } from './utils/storage';
import { LocationShare } from './types';

function App() {
  const [instructions, setInstructions] = useState('');
  const [expiryHours, setExpiryHours] = useState(1);
  const [currentShare, setCurrentShare] = useState<LocationShare | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const { loading: geoLoading, error: geoError, getCurrentLocation } = useGeolocation();
  const { loading: addressLoading, error: addressError, getAddress } = useReverseGeocode();
  const { loading: qrLoading, error: qrError, generateQR } = useQRCode();

  const isLoading = geoLoading || addressLoading || qrLoading;
  const hasError = geoError || addressError || qrError;

  const handleCreateShare = async () => {
    try {
      // Get current location
      const coords = await getCurrentLocation();
      
      // Get address from coordinates
      const address = await getAddress(coords.latitude, coords.longitude);
      
      // Create location share object
      const shareId = generateShareId();
      const now = new Date();
      const expiresAt = new Date(now.getTime() + expiryHours * 60 * 60 * 1000);
      
      const locationShare: LocationShare = {
        shareId,
        latitude: coords.latitude,
        longitude: coords.longitude,
        address,
        instructions: instructions.trim(),
        createdAt: now,
        expiresAt,
      };

      // Create shareable data (could be a URL in production)
      const shareData = {
        location: {
          lat: coords.latitude,
          lng: coords.longitude,
          address,
        },
        instructions: instructions.trim(),
        expires: expiresAt.toISOString(),
        id: shareId,
      };

      // Generate QR code with the share data
      const shareUrl = `https://pinpoint-share.app/view/${shareId}?data=${encodeURIComponent(JSON.stringify(shareData))}`;
      await generateQR(shareUrl);
      
      // Save to local storage
      saveLocationShare(locationShare);
      
      // Set current share for display
      setCurrentShare(locationShare);
      
      // Reset form
      setInstructions('');
      
    } catch (error) {
      console.error('Failed to create share:', error);
      alert(error instanceof Error ? error.message : 'Failed to create location share');
    }
  };

  const handleExpiry = () => {
    setCurrentShare(null);
    alert('Location share has expired and is no longer accessible.');
  };

  const resetShare = () => {
    setCurrentShare(null);
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto px-4 py-8 max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <MapPin className="w-8 h-8 text-accent" />
            <h1 className="text-2xl font-semibold text-text">PinPoint Share</h1>
          </div>
          <p className="text-gray-600 text-sm">
            Instantly share your exact location with a QR code
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {!currentShare ? (
            <>
              {/* Location Sharing Form */}
              <div className="bg-surface rounded-lg shadow-card p-6 space-y-6">
                <div className="space-y-4">
                  <Input
                    variant="textarea"
                    label="Delivery Instructions (Optional)"
                    placeholder="e.g., Leave by the blue door, Ring bell twice, Call upon arrival..."
                    value={instructions}
                    onChange={setInstructions}
                    maxLength={200}
                    rows={3}
                  />
                  
                  <ExpirySelector
                    selected={expiryHours}
                    onChange={setExpiryHours}
                  />
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  loading={isLoading}
                  disabled={isLoading}
                  onClick={handleCreateShare}
                  icon={isLoading ? undefined : MapPin}
                  className="w-full"
                >
                  {isLoading ? 'Getting Location...' : 'Share My Location'}
                </Button>

                {hasError && (
                  <div className="text-red-600 text-sm text-center p-3 bg-red-50 rounded-md border border-red-200">
                    {geoError || addressError || qrError}
                  </div>
                )}
              </div>

              {/* Premium Features */}
              {!isPremium && (
                <PremiumFeatures onUnlockPremium={() => setIsPremium(true)} />
              )}
            </>
          ) : (
            <>
              {/* QR Code Display */}
              <QRDisplay
                qrDataUrl={currentShare.qrDataUrl || ''}
                address={currentShare.address}
                instructions={currentShare.instructions}
                expiresAt={currentShare.expiresAt}
              />

              {/* Timer and Actions */}
              <div className="bg-surface rounded-lg shadow-card p-4 space-y-4">
                <Timer
                  expiresAt={currentShare.expiresAt}
                  onExpire={handleExpiry}
                />
                
                <Button
                  variant="secondary"
                  onClick={resetShare}
                  className="w-full"
                >
                  Create New Share
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Your location data is only stored locally and expires automatically
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;