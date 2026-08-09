import { HouseProperty } from './types.js';

export const RENTO_POSITIONING = 'Step inside extraordinary luxury homes, anywhere on Earth.';

export const ADD_ON_PRICES_CENTS = {
  infinityPoolHeating: 15000,
  privateChefService: 45000,
  saunaDeck: 12000,
  helipadAccess: 30000,
  telescope: 7500,
  projector: 5000,
  accessibilityRamp: 0
};

export const PLATFORM_FEE_PERCENTAGE = 0.08;
export const ESTIMATED_TAX_PERCENTAGE = 0.10;

export const DEMO_USERS = [
  {
    id: 'user_guest_1',
    email: 'guest@rento.pod',
    name: 'Alex Explorer',
    role: 'guest',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user_customer_1',
    email: 'customer@rento.pod',
    name: 'Sarah Jenkins',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user_partner_1',
    email: 'partner@rento.pod',
    name: 'Marcus Vance',
    role: 'partner',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'user_admin_1',
    email: 'admin@rento.pod',
    name: 'Elena Rostova',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  }
];

export const SEEDED_HOUSES: HouseProperty[] = [
  {
    id: 'house_obsidian_cliff',
    slug: 'obsidian-cliff-villa',
    title: 'The Obsidian Cliff Villa',
    tagline: 'Cantilevered architectural masterpiece overlooking the Pacific coastline',
    description: 'Suspended over a private ocean cliff in Malibu, The Obsidian Cliff Villa is a modern architectural icon. Features floor-to-ceiling smoked glass, an cantilevered oceanfront infinity pool, private wine vault, and automated 3D room-to-room flow walkthrough.',
    category: 'cliffside-villa',
    capacity: 10,
    bedrooms: 5,
    bathrooms: 6,
    squareFeet: 7200,
    dimensions: { diameterMeters: 8, heightMeters: 4, footprintSqMeters: 7200, weightKg: 1500 },
    deliveryRadiusKm: 250,
    cancellationPolicy: 'flexible',
    pricing: {
      nightlyRateCents: 185000,
      conciergeFeeCents: 25000,
      cleaningFeeCents: 35000,
      securityDepositCents: 250000,
      deliveryBaseFeeCents: 25000,
      setupFeeCents: 15000
    },
    rating: 4.98,
    reviewCount: 48,
    status: 'active',
    host: {
      id: 'user_partner_1',
      name: 'Marcus Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      superhost: true,
      rating: 4.98,
      responseRate: '100%',
      joinedDate: 'March 2023'
    },
    media: [
      {
        id: 'm1',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80',
        alt: 'Obsidian Cliff Villa exterior over Pacific ocean cliff',
        type: 'image',
        isPrimary: true
      },
      {
        id: 'm2',
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80',
        alt: 'Cantilevered living room with glass walls',
        type: 'image'
      }
    ],
    amenities: [
      { id: 'a1', name: 'Cliffside Infinity Pool', icon: 'droplet', category: 'outdoor' },
      { id: 'a2', name: 'Private Ocean Terrace', icon: 'sun', category: 'outdoor' },
      { id: 'a3', name: 'Master Sky Suite', icon: 'bed', category: 'luxury' },
      { id: 'a4', name: 'Smart Climate & Audio', icon: 'volume-2', category: 'tech' }
    ],
    rooms: [
      {
        id: 'r_foyer',
        name: 'Grand Entrance Foyer',
        type: 'foyer',
        description: 'Double-height entrance with floating marble staircase and ocean view glass corridor.',
        cameraPos: { x: 0, y: 3, z: 8 },
        cameraTarget: { x: 0, y: 1.5, z: 0 },
        hotspots: [
          { id: 'hs1', label: 'Enter Living Room →', targetRoomId: 'r_living', pos: { x: 2, y: 1.5, z: -2 } },
          { id: 'hs2', label: 'Go to Master Suite →', targetRoomId: 'r_master', pos: { x: -2, y: 2.5, z: -1 } }
        ],
        features: ['Floating Staircase', 'Water Feature', 'Smart Security Keypad'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_living',
        name: 'Grand Oceanfront Living Room',
        type: 'living',
        description: 'Sunken conversation pit with suspended fireplace and 270° panoramic Pacific views.',
        cameraPos: { x: 4, y: 2.5, z: 2 },
        cameraTarget: { x: 0, y: 1.2, z: -3 },
        hotspots: [
          { id: 'hs3', label: 'Step onto Sunset Terrace →', targetRoomId: 'r_terrace', pos: { x: 0, y: 1.2, z: -6 } },
          { id: 'hs4', label: 'Step to Kitchen Bar →', targetRoomId: 'r_kitchen', pos: { x: -4, y: 1.2, z: -1 } }
        ],
        features: ['Suspended Fireplace', 'Motorized Glass Walls', 'Bang & Olufsen Sound'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_kitchen',
        name: 'Stone Island Kitchen',
        type: 'kitchen',
        description: 'A working chef kitchen framed by dark oak cabinetry, a monolithic stone island, and a clear sightline back to the ocean.',
        cameraPos: { x: -5, y: 2.2, z: -1 },
        cameraTarget: { x: -1, y: 1.2, z: -3 },
        hotspots: [
          { id: 'hs10', label: 'Return to Living Room', targetRoomId: 'r_living', pos: { x: 1, y: 1.2, z: -2 } },
          { id: 'hs11', label: 'Continue to Dining Room', targetRoomId: 'r_dining', pos: { x: -4, y: 1.2, z: -5 } }
        ],
        features: ['Book-matched stone island', 'Gaggenau appliance wall', 'Concealed prep kitchen'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_dining',
        name: 'Ocean Dining Room',
        type: 'living',
        description: 'A ten-seat dining room with a sculptural pendant and sliding walls that open the entire table to the coastal air.',
        cameraPos: { x: -6, y: 2.3, z: -5 },
        cameraTarget: { x: -1, y: 1.3, z: -7 },
        hotspots: [
          { id: 'hs12', label: 'Back to Kitchen', targetRoomId: 'r_kitchen', pos: { x: -3, y: 1.2, z: -2 } },
          { id: 'hs13', label: 'Open the Terrace', targetRoomId: 'r_terrace', pos: { x: 1, y: 1.3, z: -9 } }
        ],
        features: ['Ten-seat oak table', 'Operable glass wall', 'Temperature-controlled wine wall'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_terrace',
        name: 'Cliffside Infinity Pool Terrace',
        type: 'pool',
        description: 'Cantilevered teak deck with heated saltwater infinity pool and outdoor lounge pit.',
        cameraPos: { x: 0, y: 2, z: -10 },
        cameraTarget: { x: 0, y: 0.5, z: -16 },
        hotspots: [
          { id: 'hs5', label: 'Return to Living Room ←', targetRoomId: 'r_living', pos: { x: 0, y: 1.5, z: -4 } },
          { id: 'hs6', label: 'Enter Master Sky Suite →', targetRoomId: 'r_master', pos: { x: 4, y: 3.5, z: -8 } }
        ],
        features: ['Saltwater Infinity Pool', 'Subzero Outdoor Lounge', 'Fire Table'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_master',
        name: 'Master Sky Suite',
        type: 'master-suite',
        description: 'Corner penthouse bedroom suite with private balcony, motorized blackout shades, and soaking tub.',
        cameraPos: { x: -4, y: 5, z: -4 },
        cameraTarget: { x: 0, y: 4, z: -8 },
        hotspots: [
          { id: 'hs7', label: 'Return to Foyer ←', targetRoomId: 'r_foyer', pos: { x: 2, y: 3, z: 2 } }
        ],
        features: ['Custom King Bed', 'Freestanding Stone Tub', 'Walk-In Dressing Vault'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_gallery',
        name: 'Private Gallery Hall',
        type: 'foyer',
        description: 'A quiet circulation spine for the villa, with lime-plaster walls, museum lighting, and framed views into the courtyard.',
        cameraPos: { x: 5, y: 2.2, z: 3 },
        cameraTarget: { x: 5, y: 1.4, z: -3 },
        hotspots: [
          { id: 'hs14', label: 'Return to Entrance', targetRoomId: 'r_foyer', pos: { x: 2, y: 1.3, z: 3 } },
          { id: 'hs15', label: 'Enter Master Suite', targetRoomId: 'r_master', pos: { x: 5, y: 2.2, z: -5 } }
        ],
        features: ['Museum-grade lighting', 'Lime-plaster walls', 'Courtyard sightline'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_spa',
        name: 'Travertine Bath Suite',
        type: 'sauna',
        description: 'A private bathing room carved in travertine with a garden shower, deep soaking tub, and heated stone bench.',
        cameraPos: { x: -6, y: 4.5, z: -7 },
        cameraTarget: { x: -2, y: 3.8, z: -9 },
        hotspots: [
          { id: 'hs16', label: 'Return to Master Suite', targetRoomId: 'r_master', pos: { x: -2, y: 3, z: -5 } },
          { id: 'hs17', label: 'Step onto Pool Terrace', targetRoomId: 'r_terrace', pos: { x: 1, y: 2, z: -10 } }
        ],
        features: ['Vein-cut travertine', 'Garden rain shower', 'Heated stone bench'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_library',
        name: 'Cliff Library',
        type: 'living',
        description: 'A small retreat above the water with built-in walnut shelving, a daybed, and a desk facing the horizon.',
        cameraPos: { x: 6, y: 4.2, z: -2 },
        cameraTarget: { x: 3, y: 3.6, z: -7 },
        hotspots: [
          { id: 'hs18', label: 'Return to Gallery', targetRoomId: 'r_gallery', pos: { x: 5, y: 2.3, z: 0 } },
          { id: 'hs19', label: 'Continue to Master Suite', targetRoomId: 'r_master', pos: { x: 1, y: 3, z: -6 } }
        ],
        features: ['Walnut library wall', 'Ocean-facing work desk', 'Integrated daybed'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=82'
      }
    ],
    configDefaults: {
      materialShell: 'obsidian',
      interiorPackage: 'modern-italian',
      lightingPreset: 'aurora-mint',
      climatePackage: 'smart-zoned-hvac',
      bedLayout: 'king-plush',
      addOns: {
        infinityPoolHeating: true,
        privateChefService: true,
        saunaDeck: false,
        helipadAccess: false,
        telescope: true,
        projector: false,
        accessibilityRamp: false
      }
    },
    location: {
      city: 'Malibu',
      region: 'California',
      country: 'USA',
      lat: 34.0259,
      lng: -118.7798
    },
    features: [
      'Cantilevered oceanfront saltwater infinity pool',
      'Automated 3D room-to-room walkthrough engine',
      '24/7 White-glove butler & private chef options'
    ]
  },
  {
    id: 'house_aurora_sanctuary',
    slug: 'aurora-glass-sanctuary',
    title: 'The Aurora Glass Sanctuary',
    tagline: 'Alpine estate with 360° transparent dome roof for stargazing',
    description: 'Set amidst pristine Aspen pine forests, The Aurora Glass Sanctuary pairs rustic cedar timber framing with an aviation acrylic transparent dome roof. Features heated stone floors, red-cedar sauna deck, and star-chart projector.',
    category: 'glass-sanctuary',
    capacity: 8,
    bedrooms: 4,
    bathrooms: 5,
    squareFeet: 5800,
    dimensions: { diameterMeters: 7, heightMeters: 3.8, footprintSqMeters: 5800, weightKg: 1200 },
    deliveryRadiusKm: 250,
    cancellationPolicy: 'moderate',
    pricing: {
      nightlyRateCents: 145000,
      conciergeFeeCents: 20000,
      cleaningFeeCents: 30000,
      securityDepositCents: 200000,
      deliveryBaseFeeCents: 20000,
      setupFeeCents: 15000
    },
    rating: 4.96,
    reviewCount: 36,
    status: 'active',
    host: {
      id: 'user_partner_1',
      name: 'Marcus Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      superhost: true,
      rating: 4.98,
      responseRate: '100%',
      joinedDate: 'March 2023'
    },
    media: [
      {
        id: 'm3',
        url: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=1200&auto=format&fit=crop&q=80',
        alt: 'Aurora Glass Sanctuary under starry night sky',
        type: 'image',
        isPrimary: true
      }
    ],
    amenities: [
      { id: 'a5', name: '360° Glass Sky Canopy', icon: 'eye', category: 'luxury' },
      { id: 'a6', name: 'Wood-Fired Sauna', icon: 'flame', category: 'wellness' }
    ],
    rooms: [
      {
        id: 'r_sanctuary_dome',
        name: 'Great Stargazing Dome Hall',
        type: 'living',
        description: 'Soaring glass dome ceiling with central stone hearth and celestial telescope.',
        cameraPos: { x: 0, y: 3, z: 6 },
        cameraTarget: { x: 0, y: 1.5, z: 0 },
        hotspots: [
          { id: 'hs8', label: 'Step onto Sauna Deck →', targetRoomId: 'r_sauna_deck', pos: { x: 3, y: 1.5, z: -2 } }
        ],
        features: ['360° Aviation Glass Canopy', 'Computerized Telescope', 'Radiant Heated Floor'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=400&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_sauna_deck',
        name: 'Red-Cedar Sauna Deck',
        type: 'sauna',
        description: 'Outdoor Finnish wood-fired sauna deck with snow plunge pool.',
        cameraPos: { x: 5, y: 2, z: -2 },
        cameraTarget: { x: 2, y: 1, z: -5 },
        hotspots: [
          { id: 'hs9', label: 'Return to Dome Hall ←', targetRoomId: 'r_sanctuary_dome', pos: { x: -2, y: 1.5, z: 2 } }
        ],
        features: ['Finnish Sauna Unit', 'Cold Plunge Tub', 'Pine Canopy View'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_alpine_kitchen',
        name: 'Cedar Hearth Kitchen',
        type: 'kitchen',
        description: 'An open kitchen in smoked oak and soapstone, centered on a wood hearth for long winter dinners.',
        cameraPos: { x: -4, y: 2.2, z: 1 },
        cameraTarget: { x: 0, y: 1.2, z: -2 },
        hotspots: [
          { id: 'hs20', label: 'Return to Dome Hall', targetRoomId: 'r_sanctuary_dome', pos: { x: 1, y: 1.2, z: 0 } },
          { id: 'hs21', label: 'Continue to Dining Nook', targetRoomId: 'r_alpine_dining', pos: { x: -3, y: 1.2, z: -4 } }
        ],
        features: ['Soapstone worktop', 'Wood-fired hearth', 'Hidden pantry'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_alpine_dining',
        name: 'Forest Dining Nook',
        type: 'living',
        description: 'A cedar-lined dining bay looking directly into the pines, with a built-in banquette for eight.',
        cameraPos: { x: -5, y: 2, z: -4 },
        cameraTarget: { x: -1, y: 1.1, z: -6 },
        hotspots: [
          { id: 'hs22', label: 'Back to Kitchen', targetRoomId: 'r_alpine_kitchen', pos: { x: -2, y: 1.2, z: -2 } },
          { id: 'hs23', label: 'Enter Primary Bedroom', targetRoomId: 'r_alpine_suite', pos: { x: 2, y: 1.3, z: -7 } }
        ],
        features: ['Built-in cedar banquette', 'Forest panorama', 'Handblown pendant'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_alpine_suite',
        name: 'Primary Forest Suite',
        type: 'master-suite',
        description: 'A low, calm sleeping room with a framed pine view, wool textiles, and direct access to the bathing room.',
        cameraPos: { x: 4, y: 2.2, z: -4 },
        cameraTarget: { x: 1, y: 1.2, z: -7 },
        hotspots: [
          { id: 'hs24', label: 'Return to Dining Nook', targetRoomId: 'r_alpine_dining', pos: { x: 0, y: 1.2, z: -3 } },
          { id: 'hs25', label: 'Enter Stone Bath', targetRoomId: 'r_alpine_bath', pos: { x: 4, y: 1.2, z: -7 } }
        ],
        features: ['Wool acoustic wall', 'King platform bed', 'Forest reading bench'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200&auto=format&fit=crop&q=82'
      },
      {
        id: 'r_alpine_bath',
        name: 'Stone Bathing Room',
        type: 'sauna',
        description: 'A slate-lined bath with a deep cedar soaking tub and a skylight positioned for snowfall views.',
        cameraPos: { x: 6, y: 2.2, z: -6 },
        cameraTarget: { x: 3, y: 1.2, z: -8 },
        hotspots: [
          { id: 'hs26', label: 'Return to Primary Suite', targetRoomId: 'r_alpine_suite', pos: { x: 3, y: 1.2, z: -4 } },
          { id: 'hs27', label: 'Continue to Sauna Deck', targetRoomId: 'r_sauna_deck', pos: { x: 6, y: 1.2, z: -9 } }
        ],
        features: ['Cedar soaking tub', 'Snow-view skylight', 'Heated slate floor'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop&q=82'
      }
    ],
    configDefaults: {
      materialShell: 'obsidian',
      interiorPackage: 'nordic-minimalist',
      lightingPreset: 'aurora-mint',
      climatePackage: 'subzero-thermal',
      bedLayout: 'queen-panoramic',
      addOns: {
        infinityPoolHeating: false,
        privateChefService: true,
        saunaDeck: true,
        helipadAccess: false,
        telescope: true,
        projector: true,
        accessibilityRamp: false
      }
    },
    location: {
      city: 'Aspen',
      region: 'Colorado',
      country: 'USA',
      lat: 39.1911,
      lng: -106.8175
    },
    features: [
      '360° Aviation acrylic stargazing dome',
      'Nordic cedar sauna deck with cold plunge',
      'Radiant heated stone flooring throughout'
    ]
  },
  {
    id: 'house_mirage_desert',
    slug: 'mirage-desert-oasis',
    title: 'The Mirage Desert Oasis & Observatory',
    tagline: 'Subterranean luxury sanctuary in Joshua Tree with stargazing dome & thermal springs',
    description: 'Seamlessly carved into golden desert monoliths in Joshua Tree, The Mirage is a sanctuary of thermal stone, subterranean water pools, computerized observatory, and panoramic glass walls opening onto ancient desert dunes.',
    category: 'desert-oasis',
    capacity: 6,
    bedrooms: 3,
    bathrooms: 4,
    squareFeet: 4900,
    dimensions: { diameterMeters: 9, heightMeters: 4.2, footprintSqMeters: 4900, weightKg: 1800 },
    deliveryRadiusKm: 300,
    cancellationPolicy: 'flexible',
    pricing: {
      nightlyRateCents: 165000,
      conciergeFeeCents: 22000,
      cleaningFeeCents: 28000,
      securityDepositCents: 200000,
      deliveryBaseFeeCents: 22000,
      setupFeeCents: 15000
    },
    rating: 4.99,
    reviewCount: 52,
    status: 'active',
    host: {
      id: 'user_partner_1',
      name: 'Marcus Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      superhost: true,
      rating: 4.98,
      responseRate: '100%',
      joinedDate: 'March 2023'
    },
    media: [
      {
        id: 'm_des_1',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
        alt: 'Mirage Desert Villa with infinity pool over golden dunes',
        type: 'image',
        isPrimary: true
      },
      {
        id: 'm_des_2',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
        alt: 'Subterranean glass courtyard in Joshua Tree',
        type: 'image'
      }
    ],
    amenities: [
      { id: 'a_d1', name: 'Computerized Stargazing Observatory', icon: 'eye', category: 'luxury' },
      { id: 'a_d2', name: 'Thermal Desert Plunge Springs', icon: 'droplet', category: 'wellness' },
      { id: 'a_d3', name: 'Desert Dune Fire Pit', icon: 'flame', category: 'outdoor' },
      { id: 'a_d4', name: 'Solar Energy Microgrid', icon: 'sun', category: 'tech' }
    ],
    rooms: [
      {
        id: 'r_desert_foyer',
        name: 'Sunken Monolith Foyer',
        type: 'foyer',
        description: 'Carved travertine courtyard entry surrounded by desert flora and natural sandstone pillars.',
        cameraPos: { x: 0, y: 2.5, z: 7 },
        cameraTarget: { x: 0, y: 1.2, z: 0 },
        hotspots: [
          { id: 'hs_d1', label: 'Enter Dune Infinity Pool Lounge →', targetRoomId: 'r_desert_lounge', pos: { x: 2.5, y: 1.5, z: -2 } },
          { id: 'hs_d2', label: 'Ascend to Stargazing Observatory →', targetRoomId: 'r_desert_observatory', pos: { x: -2.5, y: 2.8, z: -1 } }
        ],
        features: ['Carved Sandstone Wall', 'Reflecting Pool', 'Desert Bonsai Sanctuary'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_desert_lounge',
        name: 'Dune Infinity Pool Lounge',
        type: 'living',
        description: 'Sunken seating area floating beside a zero-edge thermal pool overlooking endless golden sand dunes.',
        cameraPos: { x: 4, y: 2.2, z: 2 },
        cameraTarget: { x: 0, y: 1.1, z: -3 },
        hotspots: [
          { id: 'hs_d3', label: 'Step into Zen Tea & Chef Kitchen →', targetRoomId: 'r_desert_kitchen', pos: { x: -3.5, y: 1.2, z: -4 } },
          { id: 'hs_d4', label: 'Descend to Subterranean Thermal Spa →', targetRoomId: 'r_desert_spa', pos: { x: 3, y: 0.5, z: -6 } },
          { id: 'hs_d5', label: 'Return to Monolith Foyer ←', targetRoomId: 'r_desert_foyer', pos: { x: 0, y: 1.5, z: 4 } }
        ],
        features: ['Thermal Heated Saltwater', 'Motorized Wind Shields', 'Bang & Olufsen Acoustics'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_desert_kitchen',
        name: 'Zen Tea & Chef Kitchen',
        type: 'kitchen',
        description: 'Custom micro-cement kitchen island with Japanese tea ceremony bar and concealed Sub-Zero appliances.',
        cameraPos: { x: -4.5, y: 2.1, z: -2 },
        cameraTarget: { x: -0.5, y: 1.2, z: -4 },
        hotspots: [
          { id: 'hs_d6', label: 'Return to Dune Lounge ←', targetRoomId: 'r_desert_lounge', pos: { x: 2, y: 1.2, z: 0 } },
          { id: 'hs_d7', label: 'Enter Celestial Dune Suite →', targetRoomId: 'r_desert_suite', pos: { x: -4, y: 1.5, z: -8 } }
        ],
        features: ['Japanese Teppanyaki Grill', 'Handcrafted Cedar Cabinetry', 'Purified Artesian Spring Bar'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_desert_suite',
        name: 'Celestial Dune Suite',
        type: 'master-suite',
        description: 'Corner bedroom with retractable glass ceiling, custom linen king bed, and private outdoor fire bath.',
        cameraPos: { x: -5, y: 3, z: -6 },
        cameraTarget: { x: -1, y: 1.8, z: -9 },
        hotspots: [
          { id: 'hs_d8', label: 'Return to Kitchen ←', targetRoomId: 'r_desert_kitchen', pos: { x: 2, y: 1.2, z: 2 } },
          { id: 'hs_d9', label: 'Stargazing Dome Observatory →', targetRoomId: 'r_desert_observatory', pos: { x: 4, y: 3.5, z: -4 } }
        ],
        features: ['Retractable Roof Panel', 'Freestanding Copper Bath', 'Organic Linen Bedding'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_desert_observatory',
        name: 'Stargazing Observatory Dome',
        type: 'skydeck',
        description: 'High-altitude glass dome equipped with automated Celestron optical telescope and star chart projection system.',
        cameraPos: { x: 0, y: 5, z: -2 },
        cameraTarget: { x: 0, y: 2, z: -6 },
        hotspots: [
          { id: 'hs_d10', label: 'Return to Monolith Foyer ←', targetRoomId: 'r_desert_foyer', pos: { x: 0, y: 2, z: 6 } },
          { id: 'hs_d11', label: 'Enter Celestial Suite ←', targetRoomId: 'r_desert_suite', pos: { x: -4, y: 2.5, z: -4 } }
        ],
        features: ['Deep-Space Telescope', 'Acoustic Sound Isolation', 'Night Vision Mode'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_desert_spa',
        name: 'Subterranean Thermal Spa',
        type: 'sauna',
        description: 'Natural sandstone cave steam bath with thermal mineral plunge pool and glowing rock crystal walls.',
        cameraPos: { x: 4, y: 1.5, z: -7 },
        cameraTarget: { x: 1, y: 1, z: -10 },
        hotspots: [
          { id: 'hs_d12', label: 'Return to Dune Pool Lounge ←', targetRoomId: 'r_desert_lounge', pos: { x: -2, y: 2, z: 3 } }
        ],
        features: ['Mineral Hot Springs', 'Eucalyptus Steam Chamber', 'Himalayan Salt Wall'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&auto=format&fit=crop&q=80'
      }
    ],
    configDefaults: {
      materialShell: 'titanium',
      interiorPackage: 'boho-luxury',
      lightingPreset: 'solar-amber',
      climatePackage: 'smart-zoned-hvac',
      bedLayout: 'king-plush',
      addOns: {
        infinityPoolHeating: true,
        privateChefService: true,
        saunaDeck: true,
        helipadAccess: false,
        telescope: true,
        projector: true,
        accessibilityRamp: true
      }
    },
    location: {
      city: 'Joshua Tree',
      region: 'California',
      country: 'USA',
      lat: 34.1347,
      lng: -116.3131
    },
    features: [
      'Subterranean natural thermal springs & spa',
      'Computerized deep-space astronomical observatory',
      'Solar microgrid zero-emissions power system'
    ]
  },
  {
    id: 'house_celestia_lagoon',
    slug: 'celestia-floating-lagoon',
    title: 'The Celestia Floating Lagoon Villa',
    tagline: 'Overwater architectural jewel with glass ocean floor & coral reef lagoon slide',
    description: 'Perched directly above the pristine turquoise lagoons of Bora Bora, The Celestia features seamless teak decks, underwater viewing floor panels, private catamaran dock, and open-air coral reef lounge.',
    category: 'overwater-sanctuary',
    capacity: 8,
    bedrooms: 4,
    bathrooms: 5,
    squareFeet: 6200,
    dimensions: { diameterMeters: 10, heightMeters: 4.5, footprintSqMeters: 6200, weightKg: 2100 },
    deliveryRadiusKm: 500,
    cancellationPolicy: 'flexible',
    pricing: {
      nightlyRateCents: 245000,
      conciergeFeeCents: 35000,
      cleaningFeeCents: 45000,
      securityDepositCents: 300000,
      deliveryBaseFeeCents: 30000,
      setupFeeCents: 20000
    },
    rating: 4.97,
    reviewCount: 64,
    status: 'active',
    host: {
      id: 'user_partner_1',
      name: 'Marcus Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      superhost: true,
      rating: 4.98,
      responseRate: '100%',
      joinedDate: 'March 2023'
    },
    media: [
      {
        id: 'm_cel_1',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80',
        alt: 'Celestia Overwater Lagoon Villa over turquoise ocean waters',
        type: 'image',
        isPrimary: true
      },
      {
        id: 'm_cel_2',
        url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&auto=format&fit=crop&q=80',
        alt: 'Overwater deck with private ocean plunge pool',
        type: 'image'
      }
    ],
    amenities: [
      { id: 'a_c1', name: 'Glass Floor Underwater Viewing Lounge', icon: 'eye', category: 'luxury' },
      { id: 'a_c2', name: 'Private Lagoon Catamaran Dock', icon: 'compass', category: 'outdoor' },
      { id: 'a_c3', name: 'Overwater Sunset Plunge Pool', icon: 'droplet', category: 'outdoor' },
      { id: 'a_c4', name: 'Personal Seabob Watercraft Fleet', icon: 'zap', category: 'tech' }
    ],
    rooms: [
      {
        id: 'r_lagoon_arrival',
        name: 'Water Pavilion Arrival',
        type: 'foyer',
        description: 'Open-air teak boardwalk over glowing turquoise water with floating lily pads and welcome cocktail bar.',
        cameraPos: { x: 0, y: 3, z: 8 },
        cameraTarget: { x: 0, y: 1.5, z: 0 },
        hotspots: [
          { id: 'hs_c1', label: 'Step into Glass Floor Lounge →', targetRoomId: 'r_lagoon_lounge', pos: { x: 2, y: 1.5, z: -2 } },
          { id: 'hs_c2', label: 'Step onto Overwater Deck →', targetRoomId: 'r_lagoon_deck', pos: { x: -2.5, y: 1.5, z: -1 } }
        ],
        features: ['Floating Teak Walkway', 'Outrigger Canoe Slip', 'Welcome Drink Bar'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_lagoon_lounge',
        name: 'Glass Floor Ocean Lounge',
        type: 'living',
        description: 'Central living pavilion with illuminated floor-to-ceiling glass viewing panel displaying live coral and sea life below.',
        cameraPos: { x: 3.5, y: 2.2, z: 2 },
        cameraTarget: { x: 0, y: 1.2, z: -3 },
        hotspots: [
          { id: 'hs_c3', label: 'Enter Island Culinary Pavilion →', targetRoomId: 'r_lagoon_kitchen', pos: { x: -3.5, y: 1.2, z: -4 } },
          { id: 'hs_c4', label: 'Descend to Submerged Reef Bedroom →', targetRoomId: 'r_lagoon_underwater', pos: { x: 0, y: -0.5, z: -5 } },
          { id: 'hs_c5', label: 'Return to Water Arrival Pavilion ←', targetRoomId: 'r_lagoon_arrival', pos: { x: -1, y: 1.5, z: 4 } }
        ],
        features: ['Illuminated Underwater Reef View', 'Motorized Silk Screens', 'Hydraulic Glass Deck'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_lagoon_kitchen',
        name: 'Island Culinary Pavilion',
        type: 'kitchen',
        description: 'Teak and white marble island kitchen framing 180° ocean views with private chef teppanyaki station.',
        cameraPos: { x: -4, y: 2.2, z: -1 },
        cameraTarget: { x: -0.5, y: 1.2, z: -3 },
        hotspots: [
          { id: 'hs_c6', label: 'Return to Glass Floor Lounge ←', targetRoomId: 'r_lagoon_lounge', pos: { x: 2, y: 1.2, z: 1 } },
          { id: 'hs_c7', label: 'Enter Overwater Horizon Suite →', targetRoomId: 'r_lagoon_suite', pos: { x: -4, y: 1.5, z: -7 } }
        ],
        features: ['Teppanyaki Cooking Island', 'Tropical Fruit Sommelier Station', 'Refrigerated Wine Reserve'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_lagoon_suite',
        name: 'Overwater Horizon Suite',
        type: 'master-suite',
        description: 'Floating bedroom penthouse with direct lagoon drop hammock, outdoor rain shower, and infinity plunge tub.',
        cameraPos: { x: -5, y: 3, z: -6 },
        cameraTarget: { x: -1, y: 1.8, z: -9 },
        hotspots: [
          { id: 'hs_c8', label: 'Return to Kitchen ←', targetRoomId: 'r_lagoon_kitchen', pos: { x: 2, y: 1.2, z: 2 } },
          { id: 'hs_c9', label: 'Step onto Overwater Deck →', targetRoomId: 'r_lagoon_deck', pos: { x: 3.5, y: 2, z: -4 } }
        ],
        features: ['Lagoon Drop Hammock Net', 'Freestanding Oversized Soaking Tub', 'Panoramic Sunrise Balcony'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_lagoon_underwater',
        name: 'Submerged Reef Suite',
        type: 'master-suite',
        description: 'Underwater bedroom suite surrounded by 180° acrylic viewing curved glass looking into the ocean coral reef.',
        cameraPos: { x: 0, y: -2, z: -6 },
        cameraTarget: { x: 0, y: -2.5, z: -10 },
        hotspots: [
          { id: 'hs_c10', label: 'Ascend to Glass Floor Lounge ↑', targetRoomId: 'r_lagoon_lounge', pos: { x: 0, y: 1, z: 3 } }
        ],
        features: ['Curved Acrylic Ocean Window', 'Subsea Ambient Lighting Control', 'Acoustic Soundproofing'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_lagoon_deck',
        name: 'Sunset Catamaran Deck & Pool',
        type: 'pool',
        description: 'Multi-tiered outdoor teak deck with freshwater infinity pool, overwater sunbeds, and direct lagoon stair entry.',
        cameraPos: { x: 0, y: 2, z: -8 },
        cameraTarget: { x: 0, y: 0.5, z: -14 },
        hotspots: [
          { id: 'hs_c11', label: 'Return to Arrival Pavilion ←', targetRoomId: 'r_lagoon_arrival', pos: { x: 2, y: 1.5, z: 6 } },
          { id: 'hs_c12', label: 'Enter Overwater Horizon Suite →', targetRoomId: 'r_lagoon_suite', pos: { x: -3.5, y: 2, z: -2 } }
        ],
        features: ['Freshwater Infinity Pool', 'Submerged Sun Loungers', 'Overwater Fire Pit'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&auto=format&fit=crop&q=80'
      }
    ],
    configDefaults: {
      materialShell: 'smoked-glass',
      interiorPackage: 'modern-italian',
      lightingPreset: 'aurora-mint',
      climatePackage: 'smart-zoned-hvac',
      bedLayout: 'king-plush',
      addOns: {
        infinityPoolHeating: true,
        privateChefService: true,
        saunaDeck: true,
        helipadAccess: false,
        telescope: false,
        projector: true,
        accessibilityRamp: true
      }
    },
    location: {
      city: 'Bora Bora',
      region: 'French Polynesia',
      country: 'France',
      lat: -16.5004,
      lng: -151.7415
    },
    features: [
      'Submerged acrylic ocean reef viewing bedroom suite',
      'Overwater freshwater infinity pool & lagoon slide',
      'Private lagoon catamaran dock & Seabob watercraft'
    ]
  },
  {
    id: 'house_solstice_penthouse',
    slug: 'solstice-horizon-penthouse',
    title: 'The Solstice Horizon Penthouse',
    tagline: 'Crown jewel penthouse in Manhattan with 360° skyline views & private sky spa',
    description: 'Soaring 80 stories above Manhattan, The Solstice Penthouse pairs bronzed titanium architecture with private elevator vestibule, floating glass cantilevered dining room, and open-air skyline infinity pool.',
    category: 'sky-penthouse',
    capacity: 10,
    bedrooms: 5,
    bathrooms: 6,
    squareFeet: 8500,
    dimensions: { diameterMeters: 12, heightMeters: 5, footprintSqMeters: 8500, weightKg: 2500 },
    deliveryRadiusKm: 200,
    cancellationPolicy: 'strict',
    pricing: {
      nightlyRateCents: 295000,
      conciergeFeeCents: 40000,
      cleaningFeeCents: 50000,
      securityDepositCents: 350000,
      deliveryBaseFeeCents: 35000,
      setupFeeCents: 25000
    },
    rating: 4.99,
    reviewCount: 71,
    status: 'active',
    host: {
      id: 'user_partner_1',
      name: 'Marcus Vance',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      superhost: true,
      rating: 4.98,
      responseRate: '100%',
      joinedDate: 'March 2023'
    },
    media: [
      {
        id: 'm_sol_1',
        url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&auto=format&fit=crop&q=80',
        alt: 'Solstice Horizon Penthouse living room with Empire State skyline view',
        type: 'image',
        isPrimary: true
      },
      {
        id: 'm_sol_2',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80',
        alt: 'High-floor sky terrace and private pool overlooking NYC',
        type: 'image'
      }
    ],
    amenities: [
      { id: 'a_s1', name: 'Private Rooftop Helipad Access', icon: 'zap', category: 'luxury' },
      { id: 'a_s2', name: 'Floating Glass Sky Lounge', icon: 'eye', category: 'luxury' },
      { id: 'a_s3', name: 'Cantilevered Skyline Infinity Pool', icon: 'droplet', category: 'outdoor' },
      { id: 'a_s4', name: 'Dolby Atmos Private Screening Cinema', icon: 'volume-2', category: 'tech' }
    ],
    rooms: [
      {
        id: 'r_sky_vestibule',
        name: 'Private Elevator Vestibule',
        type: 'foyer',
        description: 'Direct high-speed elevator arrival into smoked bronze gallery with custom art installations and cityscape view.',
        cameraPos: { x: 0, y: 3, z: 8 },
        cameraTarget: { x: 0, y: 1.5, z: 0 },
        hotspots: [
          { id: 'hs_s1', label: 'Enter 360° Manhattan Sky Lounge →', targetRoomId: 'r_sky_lounge', pos: { x: 2, y: 1.5, z: -2 } },
          { id: 'hs_s2', label: 'Enter Floating Glass Dining Pavilion →', targetRoomId: 'r_sky_dining', pos: { x: -2.5, y: 1.5, z: -1 } }
        ],
        features: ['Biometric Elevator Keycard', 'Sculptural Bronze Gallery', 'Wine Display Vault'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_sky_lounge',
        name: '360° Manhattan Sky Lounge',
        type: 'living',
        description: 'Double-height living space with 24-foot motorized glass walls facing the Empire State & Central Park skyline.',
        cameraPos: { x: 4, y: 3, z: 3 },
        cameraTarget: { x: 0, y: 1.5, z: -4 },
        hotspots: [
          { id: 'hs_s3', label: 'Step onto Skyline Infinity Spa Deck →', targetRoomId: 'r_sky_terrace', pos: { x: 0, y: 1.5, z: -7 } },
          { id: 'hs_s4', label: 'Enter Crown Horizon Master Suite →', targetRoomId: 'r_sky_suite', pos: { x: -4, y: 2, z: -2 } },
          { id: 'hs_s5', label: 'Enter Dolby Atmos Cinema →', targetRoomId: 'r_sky_cinema', pos: { x: 4, y: 1.5, z: -2 } }
        ],
        features: ['24ft Floor-to-Ceiling Glass', 'Custom Italian Velvet Loungers', 'Steinway Automated Piano'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_sky_dining',
        name: 'Floating Glass Dining Pavilion',
        type: 'living',
        description: 'Cantilevered glass dining room floating over 57th Street with 12-seat Calacatta marble table and crystal chandelier.',
        cameraPos: { x: -4, y: 2.5, z: -1 },
        cameraTarget: { x: -0.5, y: 1.5, z: -4 },
        hotspots: [
          { id: 'hs_s6', label: 'Return to Elevator Vestibule ←', targetRoomId: 'r_sky_vestibule', pos: { x: 2, y: 1.5, z: 2 } },
          { id: 'hs_s7', label: 'Continue to Sky Lounge →', targetRoomId: 'r_sky_lounge', pos: { x: 3, y: 1.5, z: -2 } }
        ],
        features: ['12-Seat Calacatta Table', 'Cantilevered Glass Floor', 'Sommelier Wine Vault'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_sky_suite',
        name: 'Crown Horizon Master Suite',
        type: 'master-suite',
        description: 'Upper level penthouse suite featuring private terrace, motorized blackout shades, and marble bath with Central Park view.',
        cameraPos: { x: -5, y: 4, z: -6 },
        cameraTarget: { x: -1, y: 2, z: -9 },
        hotspots: [
          { id: 'hs_s8', label: 'Return to Sky Lounge ←', targetRoomId: 'r_sky_lounge', pos: { x: 2, y: 2, z: 2 } },
          { id: 'hs_s9', label: 'Step onto Skyline Spa Deck →', targetRoomId: 'r_sky_terrace', pos: { x: 3, y: 2.5, z: -4 } }
        ],
        features: ['Motorized Drapes & Shades', 'Hand-Carved Marble Tub', 'Walk-in Custom Dressing Vault'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_sky_terrace',
        name: 'Skyline Infinity Spa & Helipad',
        type: 'pool',
        description: 'Skyline terrace 80 stories in the air with heated infinity pool, outdoor fireplace, and private helipad access.',
        cameraPos: { x: 0, y: 3, z: -9 },
        cameraTarget: { x: 0, y: 1, z: -15 },
        hotspots: [
          { id: 'hs_s10', label: 'Return to Sky Lounge ←', targetRoomId: 'r_sky_lounge', pos: { x: 0, y: 2, z: 4 } },
          { id: 'hs_s11', label: 'Enter Crown Horizon Suite →', targetRoomId: 'r_sky_suite', pos: { x: -3.5, y: 2.5, z: -2 } }
        ],
        features: ['Heated Skyline Infinity Pool', 'Rooftop Helipad Gate', 'Fire Lounge'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80'
      },
      {
        id: 'r_sky_cinema',
        name: 'Private Atmos Screening Room',
        type: 'living',
        description: 'Soundproofed 4K laser screening room with plush reclining leather armchairs and private cocktail bar.',
        cameraPos: { x: 4.5, y: 2, z: -3 },
        cameraTarget: { x: 1, y: 1.2, z: -6 },
        hotspots: [
          { id: 'hs_s12', label: 'Return to Sky Lounge ←', targetRoomId: 'r_sky_lounge', pos: { x: -3, y: 1.5, z: 2 } }
        ],
        features: ['Dolby Atmos 11.4 Audio', '4K Laser Projection', 'Gourmet Popcorn Bar'],
        thumbnailUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=80'
      }
    ],
    configDefaults: {
      materialShell: 'obsidian',
      interiorPackage: 'executive-suite',
      lightingPreset: 'twilight-violet',
      climatePackage: 'smart-zoned-hvac',
      bedLayout: 'king-plush',
      addOns: {
        infinityPoolHeating: true,
        privateChefService: true,
        saunaDeck: true,
        helipadAccess: true,
        telescope: true,
        projector: true,
        accessibilityRamp: true
      }
    },
    location: {
      city: 'New York',
      region: 'New York',
      country: 'USA',
      lat: 40.7624,
      lng: -73.9738
    },
    features: [
      '80th-floor cantilevered skyline infinity pool & sky spa',
      'Private elevator vestibule & rooftop helipad access',
      'Dolby Atmos 4K laser private screening cinema'
    ]
  }
];

export const SEEDED_PODS = SEEDED_HOUSES as any;

