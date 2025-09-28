import React from 'react';
import { Copy, Download, Share2 } from 'lucide-react';
import { Button } from './Button';
import { shareQRCode, copyToClipboard } from '../utils/sharing';

interface QRDisplayProps {
  qrDataUrl: string;
  address: string;
  instructions?: string;
  expiresAt: Date;
}

export const QRDisplay: React.FC<QRDisplayProps> = ({
  qrDataUrl,
  address,
  instructions,
  expiresAt,
}) => {
  const handleShare = async () => {
    await shareQRCode(qrDataUrl, address);
  };

  const handleCopy = async () => {
    const shareText = `My location: ${address}${instructions ? `\nInstructions: ${instructions}` : ''}`;
    await copyToClipboard(shareText);
    alert('Location details copied to clipboard!');
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'location-qr.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatExpiryTime = (date: Date) => {
    return date.toLocaleString();
  };

  return (
    <div className="w-full max-w-md mx-auto bg-surface rounded-lg shadow-card p-6 space-y-6 animate-slide-up">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-text mb-2">Your Location QR Code</h3>
        <div className="qr-container p-4 rounded-lg border">
          <img 
            src={qrDataUrl} 
            alt="Location QR Code" 
            className="w-full max-w-xs mx-auto"
          />
        </div>
      </div>

      <div className="space-y-3 text-left">
        <div>
          <h4 className="font-medium text-text mb-1">Address:</h4>
          <p className="text-sm text-gray-600 break-words">{address}</p>
        </div>
        
        {instructions && (
          <div>
            <h4 className="font-medium text-text mb-1">Instructions:</h4>
            <p className="text-sm text-gray-600 break-words">{instructions}</p>
          </div>
        )}
        
        <div>
          <h4 className="font-medium text-text mb-1">Expires:</h4>
          <p className="text-sm text-gray-600">{formatExpiryTime(expiresAt)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Button
          variant="primary"
          size="sm"
          icon={Share2}
          onClick={handleShare}
          className="w-full"
        >
          Share
        </Button>
        <Button
          variant="secondary"
          size="sm"
          icon={Copy}
          onClick={handleCopy}
          className="w-full"
        >
          Copy
        </Button>
        <Button
          variant="secondary"
          size="sm"
          icon={Download}
          onClick={handleDownload}
          className="w-full"
        >
          Download
        </Button>
      </div>
    </div>
  );
};