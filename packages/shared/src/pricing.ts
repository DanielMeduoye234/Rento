import { HouseProperty, HouseConfiguration, PriceQuoteSnapshot } from './types.js';
import { ADD_ON_PRICES_CENTS, PLATFORM_FEE_PERCENTAGE, ESTIMATED_TAX_PERCENTAGE } from './constants.js';

export function calculatePriceQuote(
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

export function formatCentsToCurrency(cents: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(cents / 100);
}
