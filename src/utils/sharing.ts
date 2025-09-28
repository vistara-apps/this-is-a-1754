export const shareQRCode = async (qrDataUrl: string, address: string): Promise<void> => {
  if (navigator.share) {
    try {
      // Convert data URL to blob for sharing
      const response = await fetch(qrDataUrl);
      const blob = await response.blob();
      const file = new File([blob], 'location-qr.png', { type: 'image/png' });
      
      await navigator.share({
        title: 'My Location - PinPoint Share',
        text: `My location: ${address}`,
        files: [file],
      });
    } catch (error) {
      console.error('Error sharing:', error);
      fallbackShare(qrDataUrl, address);
    }
  } else {
    fallbackShare(qrDataUrl, address);
  }
};

const fallbackShare = (qrDataUrl: string, address: string): void => {
  // Create a temporary link to download the QR code
  const link = document.createElement('a');
  link.href = qrDataUrl;
  link.download = 'location-qr.png';
  
  // Copy address to clipboard
  if (navigator.clipboard) {
    navigator.clipboard.writeText(`My location: ${address}`);
  }
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  alert('QR code downloaded! Address copied to clipboard.');
};

export const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
};