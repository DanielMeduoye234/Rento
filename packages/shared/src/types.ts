export type UserRole = 'guest' | 'customer' | 'partner' | 'admin';

export type HouseCategory = 
  | 'cliffside-villa'
  | 'glass-sanctuary'
  | 'alpine-estate'
  | 'rooftop-penthouse'
  | 'eco-sanctuary'
  | 'desert-oasis'
  | 'overwater-sanctuary'
  | 'sky-penthouse'
  | 'stargazing'
  | 'wellness'
  | 'creator'
  | 'remote-work'
  | 'celebration'
  | 'family';

export type RoomType = 
  | 'foyer'
  | 'living'
  | 'terrace'
  | 'master-suite'
  | 'sauna'
  | 'pool'
  | 'kitchen'
  | 'skydeck';

export interface RoomHotspot {
  id: string;
  label: string;
  targetRoomId: string;
  pos: { x: number; y: number; z: number };
}

export interface RoomNode {
  id: string;
  name: string;
  type: RoomType;
  description: string;
  cameraPos: { x: number; y: number; z: number };
  cameraTarget: { x: number; y: number; z: number };
  hotspots: RoomHotspot[];
  features: string[];
  thumbnailUrl: string;
}

export interface HouseHostInfo {
  id: string;
  name: string;
  avatarUrl: string;
  superhost: boolean;
  rating: number;
  responseRate: string;
  joinedDate: string;
}

export interface HouseMediaItem {
  id: string;
  url: string;
  alt: string;
  type: 'image' | 'video' | '3d-tour' | '3d-model';
  isPrimary?: boolean;
}

export interface HouseAmenity {
  id: string;
  name: string;
  icon: string;
  category: string;
}

export interface House3DDefaults {
  materialShell: 'obsidian' | 'titanium' | 'cedar' | 'smoked-glass' | string;
  interiorPackage: 'modern-italian' | 'nordic-minimalist' | 'executive-suite' | 'boho-luxury' | 'lounge' | string;
  lightingPreset: 'aurora-mint' | 'solar-amber' | 'twilight-violet' | 'stargazer-red' | string;
  climatePackage: 'smart-zoned-hvac' | 'subzero-thermal' | 'all-weather-heat-pump' | string;
  bedLayout?: string;
  addOns: any;
}

export interface HouseProperty {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: HouseCategory;
  capacity: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  dimensions: {
    diameterMeters: number;
    heightMeters: number;
    footprintSqMeters: number;
    weightKg: number;
  };
  pricing: {
    nightlyRateCents: number;
    conciergeFeeCents: number;
    cleaningFeeCents: number;
    securityDepositCents: number;
    deliveryBaseFeeCents: number;
    setupFeeCents: number;
  };
  deliveryRadiusKm: number;
  cancellationPolicy: string;
  rating: number;
  reviewCount: number;
  status: 'active' | 'maintenance' | 'draft';
  host: HouseHostInfo;
  media: HouseMediaItem[];
  amenities: HouseAmenity[];
  rooms: RoomNode[];
  configDefaults: House3DDefaults;
  location: {
    city: string;
    region: string;
    country: string;
    lat: number;
    lng: number;
  };
  features: string[];
}

export interface HouseConfiguration {
  id: string;
  houseId?: string;
  houseSlug?: string;
  podId?: string;
  podSlug?: string;
  materialShell: House3DDefaults['materialShell'];
  interiorPackage: House3DDefaults['interiorPackage'];
  lightingPreset: House3DDefaults['lightingPreset'];
  climatePackage: House3DDefaults['climatePackage'];
  bedLayout?: string;
  addOns: any;
  customNotes?: string;
  createdAt: string;
}

// Backward compatibility aliases
export type PodProduct = HouseProperty;
export type PodConfiguration = HouseConfiguration;
export type Pod3DDefaults = House3DDefaults;

export interface PriceQuoteSnapshot {
  nightlyRateCents: number;
  nights: number;
  nightsSubtotalCents: number;
  conciergeFeeCents: number;
  cleaningFeeCents: number;
  deliveryFeeCents: number;
  setupFeeCents: number;
  addOnsSubtotalCents: number;
  couponCode?: string;
  discountCents: number;
  platformFeeCents: number;
  taxCents: number;
  securityDepositCents: number;
  grandTotalCents: number;
  currency: string;
  calculatedAt: string;
}

export type BookingStatus =
  | 'draft'
  | 'held'
  | 'payment_pending'
  | 'confirmed'
  | 'preparation'
  | 'active'
  | 'completed'
  | 'cancelled';

export interface BookingDetails {
  id: string;
  bookingRef: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  houseId?: string;
  houseTitle?: string;
  houseSlug?: string;
  podTitle?: string;
  podSlug?: string;
  configuration: HouseConfiguration;
  startDate: string;
  endDate: string;
  guests: number;
  deliveryAddress?: any;
  quote: PriceQuoteSnapshot;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AIConciergeMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  recommendedHouseSlugs?: string[];
  recommendedPodSlugs?: string[];
  suggestedPrompts?: string[];
}
