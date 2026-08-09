import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    avatar: v.optional(v.string()),
    role: v.string(), // 'guest' | 'customer' | 'partner' | 'admin'
    phone: v.optional(v.string()),
    bio: v.optional(v.string()),
    createdAt: v.string(),
  })
    .index("by_email", ["email"])
    .index("by_role", ["role"]),

  profiles: defineTable({
    userId: v.id("users"),
    savedLocations: v.array(v.object({
      address: v.string(),
      lat: v.number(),
      lng: v.number(),
      label: v.string(),
    })),
    notificationConsent: v.boolean(),
    preferredCurrency: v.string(),
    updatedAt: v.string(),
  }).index("by_user", ["userId"]),

  pods: defineTable({
    slug: v.string(),
    title: v.string(),
    tagline: v.string(),
    description: v.string(),
    category: v.string(),
    capacity: v.number(),
    dimensions: v.object({
      diameterMeters: v.number(),
      heightMeters: v.number(),
      footprintSqMeters: v.number(),
      weightKg: v.number(),
    }),
    pricing: v.object({
      nightlyRateCents: v.number(),
      deliveryBaseFeeCents: v.number(),
      setupFeeCents: v.number(),
      cleaningFeeCents: v.number(),
      securityDepositCents: v.number(),
    }),
    deliveryRadiusKm: v.number(),
    cancellationPolicy: v.string(),
    rating: v.number(),
    reviewCount: v.number(),
    status: v.string(), // 'active' | 'maintenance' | 'draft'
    hostId: v.string(),
    media: v.array(v.object({
      id: v.string(),
      url: v.string(),
      alt: v.string(),
      type: v.string(),
      isPrimary: v.optional(v.boolean()),
    })),
    amenities: v.array(v.object({
      id: v.string(),
      name: v.string(),
      icon: v.string(),
      category: v.string(),
    })),
    configDefaults: v.object({
      materialShell: v.string(),
      interiorPackage: v.string(),
      bedLayout: v.string(),
      lightingPreset: v.string(),
      climatePackage: v.string(),
      addOns: v.object({
        telescope: v.boolean(),
        projector: v.boolean(),
        saunaDeck: v.boolean(),
        accessibilityRamp: v.boolean(),
      }),
    }),
    location: v.object({
      city: v.string(),
      region: v.string(),
      country: v.string(),
      lat: v.number(),
      lng: v.number(),
    }),
    features: v.array(v.string()),
    createdAt: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_category", ["category"])
    .index("by_status", ["status"]),

  podConfigurations: defineTable({
    podId: v.string(),
    podSlug: v.string(),
    userId: v.optional(v.string()),
    materialShell: v.string(),
    interiorPackage: v.string(),
    bedLayout: v.string(),
    lightingPreset: v.string(),
    climatePackage: v.string(),
    addOns: v.object({
      telescope: v.boolean(),
      projector: v.boolean(),
      saunaDeck: v.boolean(),
      accessibilityRamp: v.boolean(),
    }),
    customNotes: v.optional(v.string()),
    createdAt: v.string(),
  }).index("by_pod", ["podId"]),

  availabilityDays: defineTable({
    podId: v.string(),
    date: v.string(), // YYYY-MM-DD
    status: v.string(), // 'available' | 'booked' | 'held' | 'blocked'
    bookingId: v.optional(v.string()),
    holdId: v.optional(v.string()),
  })
    .index("by_pod_date", ["podId", "date"])
    .index("by_pod_status", ["podId", "status"]),

  temporaryHolds: defineTable({
    podId: v.string(),
    podSlug: v.string(),
    userId: v.string(),
    configurationId: v.string(),
    startDate: v.string(),
    endDate: v.string(),
    guests: v.number(),
    expiresAt: v.string(), // ISO string
    status: v.string(), // 'active' | 'expired' | 'converted' | 'cancelled'
    createdAt: v.string(),
  })
    .index("by_pod_dates", ["podId", "startDate", "endDate"])
    .index("by_user", ["userId"])
    .index("by_status_expires", ["status", "expiresAt"]),

  bookings: defineTable({
    bookingRef: v.string(),
    customerId: v.string(),
    customerName: v.string(),
    customerEmail: v.string(),
    podId: v.string(),
    podTitle: v.string(),
    podSlug: v.string(),
    configuration: v.any(),
    startDate: v.string(),
    endDate: v.string(),
    guests: v.number(),
    deliveryAddress: v.object({
      street: v.string(),
      city: v.string(),
      state: v.string(),
      zip: v.string(),
      lat: v.number(),
      lng: v.number(),
      terrainNotes: v.optional(v.string()),
    }),
    quote: v.any(),
    status: v.string(),
    holdExpiresAt: v.optional(v.string()),
    paymentId: v.optional(v.string()),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_ref", ["bookingRef"])
    .index("by_customer", ["customerId"])
    .index("by_pod", ["podId"])
    .index("by_status", ["status"]),

  bookingEvents: defineTable({
    bookingId: v.id("bookings"),
    previousStatus: v.string(),
    newStatus: v.string(),
    actorId: v.string(),
    note: v.optional(v.string()),
    timestamp: v.string(),
  }).index("by_booking", ["bookingId"]),

  payments: defineTable({
    bookingId: v.id("bookings"),
    stripePaymentIntentId: v.string(),
    amountCents: v.number(),
    currency: v.string(),
    status: v.string(), // 'succeeded' | 'failed' | 'refunded'
    paymentMethod: v.string(),
    createdAt: v.string(),
  }).index("by_booking", ["bookingId"]),

  reviews: defineTable({
    podId: v.string(),
    podSlug: v.string(),
    authorName: v.string(),
    authorAvatar: v.string(),
    rating: v.number(),
    date: v.string(),
    comment: v.string(),
    verifiedBooking: v.boolean(),
    tripOccasion: v.string(),
  }).index("by_pod", ["podId"]),

  favorites: defineTable({
    userId: v.string(),
    podSlug: v.string(),
    createdAt: v.string(),
  }).index("by_user_pod", ["userId", "podSlug"]),

  messages: defineTable({
    conversationId: v.string(),
    senderId: v.string(),
    senderName: v.string(),
    senderRole: v.string(),
    content: v.string(),
    timestamp: v.string(),
  }).index("by_conversation", ["conversationId"]),

  notifications: defineTable({
    userId: v.string(),
    title: v.string(),
    message: v.string(),
    type: v.string(), // 'info' | 'booking' | 'system'
    read: v.boolean(),
    createdAt: v.string(),
  }).index("by_user", ["userId"]),

  auditLogs: defineTable({
    actorId: v.string(),
    action: v.string(),
    targetResource: v.string(),
    details: v.string(),
    timestamp: v.string(),
  }).index("by_timestamp", ["timestamp"]),

  articles: defineTable({
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    content: v.string(),
    category: v.string(),
    readingTime: v.string(),
    author: v.string(),
    imageUrl: v.string(),
    publishedAt: v.string(),
  }).index("by_slug", ["slug"]),
});
