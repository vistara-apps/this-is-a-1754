import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Crown, Clock, History } from 'lucide-react';
import { Button } from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface PremiumFeaturesProps {
  onUnlockPremium: () => void;
}

export const PremiumFeatures: React.FC<PremiumFeaturesProps> = ({
  onUnlockPremium,
}) => {
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
      onUnlockPremium();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  if (paid) {
    return (
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 text-yellow-800">
          <Crown className="w-5 h-5" />
          <span className="font-medium">Premium Features Unlocked!</span>
        </div>
        <p className="text-sm text-yellow-700 mt-1">
          You now have access to extended expiry times and unlimited sharing history.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4 space-y-4">
      <div className="flex items-center space-x-2 text-blue-800">
        <Crown className="w-5 h-5" />
        <span className="font-semibold">Unlock Premium Features</span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-start space-x-3">
          <Clock className="w-4 h-4 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-800">Extended Expiry Times</p>
            <p className="text-xs text-blue-600">Set custom expiry times up to 30 days</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <History className="w-4 h-4 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-800">Unlimited History</p>
            <p className="text-xs text-blue-600">Access all your previous location shares</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-center">
          <ConnectButton />
        </div>
        
        <Button
          variant="primary"
          onClick={handlePayment}
          className="w-full"
          icon={Crown}
        >
          Unlock for $0.001
        </Button>
      </div>
    </div>
  );
};