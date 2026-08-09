import { Injectable, signal, computed } from '@angular/core';
import { HouseProperty, HouseConfiguration, BookingDetails, UserRole, PriceQuoteSnapshot } from '@rento/shared';
import { SEEDED_HOUSES, DEMO_USERS, ADD_ON_PRICES_CENTS, PLATFORM_FEE_PERCENTAGE, ESTIMATED_TAX_PERCENTAGE } from '@rento/shared';

@Injectable({
  providedIn: 'root'
})
export class ConvexService {
  // Signals State
  public houses = signal<HouseProperty[]>(SEEDED_HOUSES);
  public usersList = signal(DEMO_USERS);
  public currentRole = signal<UserRole>('customer');
  public currentUser = signal(DEMO_USERS[1]); // Default to customer
  public userFavorites = signal<Set<string>>(new Set(['obsidian-cliff-villa']));
  public userConfigurations = signal<HouseConfiguration[]>([]);
  public bookings = signal<BookingDetails[]>([
    {
      id: 'bk_1',
      bookingRef: 'RTO-88A92F',
      customerId: 'user_customer_1',
      customerName: 'Sarah Jenkins',
      customerEmail: 'customer@rento.pod',
      houseId: 'house_obsidian_cliff',
      houseTitle: 'The Obsidian Cliff Villa',
      houseSlug: 'obsidian-cliff-villa',
      podTitle: 'The Obsidian Cliff Villa',
      podSlug: 'obsidian-cliff-villa',
      configuration: {
        id: 'cfg_1',
        houseId: 'house_obsidian_cliff',
        houseSlug: 'obsidian-cliff-villa',
        podId: 'house_obsidian_cliff',
        podSlug: 'obsidian-cliff-villa',
        materialShell: 'obsidian',
        interiorPackage: 'modern-italian',
        lightingPreset: 'aurora-mint',
        climatePackage: 'smart-zoned-hvac',
        addOns: { infinityPoolHeating: true, privateChefService: true, saunaDeck: false, helipadAccess: false },
        createdAt: new Date().toISOString()
      },
      startDate: '2026-09-10',
      endDate: '2026-09-13',
      guests: 6,
      quote: {
        nightlyRateCents: 185000,
        nights: 3,
        nightsSubtotalCents: 555000,
        conciergeFeeCents: 25000,
        cleaningFeeCents: 35000,
        deliveryFeeCents: 25000,
        setupFeeCents: 15000,
        addOnsSubtotalCents: 60000,
        discountCents: 0,
        platformFeeCents: 54000,
        taxCents: 72900,
        securityDepositCents: 250000,
        grandTotalCents: 1051900,
        currency: 'USD',
        calculatedAt: '2026-08-01T12:00:00Z'
      },
      status: 'confirmed',
      createdAt: '2026-08-01T12:00:00Z',
      updatedAt: '2026-08-01T12:00:00Z'
    }
  ]);
  
  public activeHold = signal<{
    holdId: string;
    house: HouseProperty;
    pod: HouseProperty;
    config: HouseConfiguration;
    startDate: string;
    endDate: string;
    guests: number;
    expiresAt: string;
  } | null>(null);

  public webGlSupported = signal<boolean>(true);
  public reducedMotion = signal<boolean>(false);
  public isAuthenticated = computed(() => this.currentUser() && this.currentUser().role !== 'guest');

  // Computed signals
  public activeHouses = computed(() => this.houses().filter(h => h.status === 'active'));
  public customerBookings = computed(() => this.bookings().filter(b => b.customerId === this.currentUser().id));
  public activePods = computed(() => this.activeHouses());

  constructor() {
    if (typeof window !== 'undefined') {
      if (window.matchMedia) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.reducedMotion.set(prefersReduced);
      }
      try {
        const savedSession = localStorage.getItem('rento_user_session');
        if (savedSession) {
          const user = JSON.parse(savedSession);
          if (user && user.id) {
            this.currentUser.set(user);
            this.currentRole.set(user.role as UserRole);
          }
        }
      } catch (e) {
        console.warn('Could not restore auth session', e);
      }
    }
  }

  public setRole(role: UserRole) {
    this.currentRole.set(role);
    const userMatch = this.usersList().find(u => u.role === role) || DEMO_USERS[0];
    this.currentUser.set(userMatch);
    if (typeof window !== 'undefined') {
      localStorage.setItem('rento_user_session', JSON.stringify(userMatch));
    }
  }

  public signUp(name: string, email: string, role: UserRole = 'customer', avatar?: string) {
    const existing = this.usersList().find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      throw new Error('An account with this email address already exists.');
    }
    const newUser = {
      id: 'usr_' + Math.random().toString(36).substring(2, 9),
      email: email.toLowerCase().trim(),
      name: name.trim(),
      role,
      avatar: avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`
    };

    this.usersList.set([newUser, ...this.usersList()]);
    this.currentUser.set(newUser);
    this.currentRole.set(role);
    if (typeof window !== 'undefined') {
      localStorage.setItem('rento_user_session', JSON.stringify(newUser));
    }
    return newUser;
  }

  public signIn(email: string, role?: UserRole) {
    const cleanEmail = email.toLowerCase().trim();
    let userMatch = this.usersList().find(u => u.email.toLowerCase() === cleanEmail);
    
    if (!userMatch) {
      // Create user record automatically if logging in with new credentials
      const targetRole = role || 'customer';
      const nameFromEmail = cleanEmail.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase());
      userMatch = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: cleanEmail,
        name: nameFromEmail || 'Verified Guest',
        role: targetRole,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
      };
      this.usersList.set([userMatch, ...this.usersList()]);
    }

    this.currentUser.set(userMatch);
    this.currentRole.set(userMatch.role as UserRole);
    if (typeof window !== 'undefined') {
      localStorage.setItem('rento_user_session', JSON.stringify(userMatch));
    }
    return userMatch;
  }

  public signOut() {
    const guestUser = DEMO_USERS[0];
    this.currentUser.set(guestUser);
    this.currentRole.set('guest');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('rento_user_session');
    }
  }

  public getHouseBySlug(slug: string): HouseProperty | undefined {
    return this.houses().find(h => h.slug === slug);
  }

  public getPodBySlug(slug: string): HouseProperty | undefined {
    return this.getHouseBySlug(slug);
  }

  public toggleFavorite(slug: string) {
    const favs = new Set(this.userFavorites());
    if (favs.has(slug)) {
      favs.delete(slug);
    } else {
      favs.add(slug);
    }
    this.userFavorites.set(favs);
  }

  public calculateQuote(
    house: HouseProperty,
    config: HouseConfiguration,
    startDateStr: string,
    endDateStr: string,
    couponCode?: string
  ): PriceQuoteSnapshot {
    const start = new Date(startDateStr);
    const end = new Date(endDateStr);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const nightlyRateCents = house.pricing.nightlyRateCents;
    const nightsSubtotalCents = nightlyRateCents * nights;

    const conciergeFeeCents = house.pricing.conciergeFeeCents;
    const cleaningFeeCents = house.pricing.cleaningFeeCents;
    const deliveryFeeCents = house.pricing.deliveryBaseFeeCents || 25000;
    const setupFeeCents = house.pricing.setupFeeCents || 15000;

    let addOnsSubtotalCents = 0;
    if (config.addOns.infinityPoolHeating) addOnsSubtotalCents += ADD_ON_PRICES_CENTS.infinityPoolHeating;
    if (config.addOns.privateChefService) addOnsSubtotalCents += ADD_ON_PRICES_CENTS.privateChefService;
    if (config.addOns.saunaDeck) addOnsSubtotalCents += ADD_ON_PRICES_CENTS.saunaDeck;
    if (config.addOns.helipadAccess) addOnsSubtotalCents += ADD_ON_PRICES_CENTS.helipadAccess;

    let discountCents = 0;
    if (couponCode) {
      const code = couponCode.toUpperCase().trim();
      if (code === 'AURORA10' || code === 'WELCOME10') {
        discountCents = Math.round(nightsSubtotalCents * 0.10);
      } else if (code === 'ESTATE20' || code === 'LUXURY20') {
        discountCents = Math.round(nightsSubtotalCents * 0.20);
      }
    }

    const taxableSubtotal = nightsSubtotalCents - discountCents + addOnsSubtotalCents + conciergeFeeCents + cleaningFeeCents;
    const platformFeeCents = Math.round(taxableSubtotal * PLATFORM_FEE_PERCENTAGE);
    const taxCents = Math.round((taxableSubtotal + platformFeeCents) * ESTIMATED_TAX_PERCENTAGE);
    const securityDepositCents = house.pricing.securityDepositCents;

    const grandTotalCents = taxableSubtotal + platformFeeCents + taxCents + securityDepositCents;

    return {
      nightlyRateCents,
      nights,
      nightsSubtotalCents,
      conciergeFeeCents,
      cleaningFeeCents,
      deliveryFeeCents,
      setupFeeCents,
      addOnsSubtotalCents,
      couponCode: discountCents > 0 ? couponCode : undefined,
      discountCents,
      platformFeeCents,
      taxCents,
      securityDepositCents,
      grandTotalCents,
      currency: 'USD',
      calculatedAt: new Date().toISOString()
    };
  }

  public createHold(house: HouseProperty, config: HouseConfiguration, startDate: string, endDate: string, guests: number) {
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    const hold = {
      holdId: 'hold_' + Math.random().toString(36).substring(2, 9),
      house,
      pod: house,
      config,
      startDate,
      endDate,
      guests,
      expiresAt
    };
    this.activeHold.set(hold);
    return hold;
  }

  public confirmBooking(
    deliveryAddress: { street: string; city: string; state: string; zip: string; lat: number; lng: number; terrainNotes?: string },
    quote: PriceQuoteSnapshot
  ): BookingDetails {
    const hold = this.activeHold();
    if (!hold) throw new Error("No active hold found");

    const ref = `RTO-${crypto.randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;
    const now = new Date().toISOString();

    const newBooking: BookingDetails = {
      id: 'bk_' + Math.random().toString(36).substring(2, 9),
      bookingRef: ref,
      customerId: this.currentUser().id,
      customerName: this.currentUser().name,
      customerEmail: this.currentUser().email,
      houseId: hold.house.id,
      houseTitle: hold.house.title,
      houseSlug: hold.house.slug,
      podTitle: hold.house.title,
      podSlug: hold.house.slug,
      configuration: hold.config,
      startDate: hold.startDate,
      endDate: hold.endDate,
      guests: hold.guests,
      deliveryAddress,
      quote,
      status: 'confirmed',
      createdAt: now,
      updatedAt: now
    };

    this.bookings.set([newBooking, ...this.bookings()]);
    this.activeHold.set(null);
    return newBooking;
  }
}
