export type MarkerType = 'tourist' | 'hospital' | 'shop' | 'restaurant' | 'event' | 'service';

export type CityMarker = {
  id: string;
  type: MarkerType;
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
};

export function toMarkerColor(type: MarkerType): string {
  switch (type) {
    case 'tourist':
      return '#2563eb';
    case 'hospital':
      return '#dc2626';
    case 'shop':
      return '#ea580c';
    case 'restaurant':
      return '#16a34a';
    case 'event':
      return '#9333ea';
    case 'service':
      return '#0891b2';
    default:
      return '#334155';
  }
}
