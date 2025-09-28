import { LocationShare } from '../types';

const STORAGE_KEY = 'pinpoint_shares';

export const saveLocationShare = (share: LocationShare): void => {
  try {
    const existing = getLocationShares();
    const updated = [...existing, share];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save location share:', error);
  }
};

export const getLocationShares = (): LocationShare[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const shares = JSON.parse(stored) as LocationShare[];
    // Filter out expired shares
    const now = new Date();
    const validShares = shares.filter(share => new Date(share.expiresAt) > now);
    
    // Update storage if we filtered out expired shares
    if (validShares.length !== shares.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validShares));
    }
    
    return validShares;
  } catch (error) {
    console.error('Failed to get location shares:', error);
    return [];
  }
};

export const getLocationShareById = (shareId: string): LocationShare | null => {
  const shares = getLocationShares();
  return shares.find(share => share.shareId === shareId) || null;
};

export const deleteLocationShare = (shareId: string): void => {
  try {
    const shares = getLocationShares();
    const updated = shares.filter(share => share.shareId !== shareId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to delete location share:', error);
  }
};

export const generateShareId = (): string => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};