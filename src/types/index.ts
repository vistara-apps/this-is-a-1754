export interface LocationShare {
  shareId: string;
  userId?: string;
  latitude: number;
  longitude: number;
  address: string;
  instructions: string;
  createdAt: Date;
  expiresAt: Date;
  shortUrl?: string;
}

export interface GeolocationCoords {
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface ReverseGeocodeResponse {
  display_name: string;
  address: {
    house_number?: string;
    road?: string;
    suburb?: string;
    city?: string;
    state?: string;
    postcode?: string;
    country?: string;
  };
}