import { mutation } from "./_generated/server";
import { SEEDED_PODS, DEMO_USERS } from "../packages/shared/src/constants";

export const seedAll = mutation({
  args: {},
  handler: async (ctx) => {
    // Clear existing pods and seed
    const existingPods = await ctx.db.query("pods").collect();
    for (const p of existingPods) {
      await ctx.db.delete(p._id);
    }

    const now = new Date().toISOString();

    for (const p of SEEDED_PODS) {
      await ctx.db.insert("pods", {
        slug: p.slug,
        title: p.title,
        tagline: p.tagline,
        description: p.description,
        category: p.category,
        capacity: p.capacity,
        dimensions: p.dimensions,
        pricing: p.pricing,
        deliveryRadiusKm: p.deliveryRadiusKm,
        cancellationPolicy: p.cancellationPolicy,
        rating: p.rating,
        reviewCount: p.reviewCount,
        status: p.status,
        hostId: p.host.id,
        media: p.media,
        amenities: p.amenities,
        configDefaults: p.configDefaults,
        location: p.location,
        features: p.features,
        createdAt: now,
      });
    }

    // Seed Demo Users
    const existingUsers = await ctx.db.query("users").collect();
    for (const u of existingUsers) {
      await ctx.db.delete(u._id);
    }

    for (const u of DEMO_USERS) {
      await ctx.db.insert("users", {
        email: u.email,
        name: u.name,
        avatar: u.avatar,
        role: u.role,
        createdAt: now,
      });
    }

    // Seed Sample Reviews
    const existingReviews = await ctx.db.query("reviews").collect();
    for (const r of existingReviews) {
      await ctx.db.delete(r._id);
    }

    const sampleReviews = [
      {
        podId: 'pod_aurora_one',
        podSlug: 'aurora-one',
        authorName: 'Clara Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2026-06-14',
        comment: 'Unbelievable experience! Waking up under the stars in Aspen with absolute warmth inside was magical. Delivery was punctual and professional.',
        verifiedBooking: true,
        tripOccasion: 'Anniversary'
      },
      {
        podId: 'pod_aurora_one',
        podSlug: 'aurora-one',
        authorName: 'David K.',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2026-05-28',
        comment: 'Proposed to my fiancé inside Aurora One during a night sky meteor shower. The host set up everything flawlessly!',
        verifiedBooking: true,
        tripOccasion: 'Proposal'
      },
      {
        podId: 'pod_solace_spa',
        podSlug: 'solace-spa',
        authorName: 'Evelyn Reed',
        authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
        rating: 5,
        date: '2026-07-02',
        comment: 'The wood-fired sauna next to Lake Tahoe was pure bliss. Total luxury escape.',
        verifiedBooking: true,
        tripOccasion: 'Wellness Retreat'
      }
    ];

    for (const r of sampleReviews) {
      await ctx.db.insert("reviews", r);
    }

    // Seed Articles
    const existingArticles = await ctx.db.query("articles").collect();
    for (const a of existingArticles) {
      await ctx.db.delete(a._id);
    }

    const sampleArticles = [
      {
        slug: 'stargazing-in-the-rockies',
        title: 'The Ultimate Guide to Alpine Stargazing',
        summary: 'How luxury geodesic domes are revolutionizing high-altitude celestial viewing.',
        content: 'Stargazing at high altitude offers unparalleled clarity...',
        category: 'Field Guide',
        readingTime: '5 min read',
        author: 'Marcus Vance',
        imageUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?w=800&auto=format&fit=crop&q=80',
        publishedAt: '2026-07-10'
      },
      {
        slug: 'mobile-sauna-culture',
        title: 'Nordic Wellness Anywhere: The Rise of Mobile Micro-Spas',
        summary: 'Exploring how thermal contrast therapy in nature boosts immune resilience.',
        content: 'Sauna culture has crossed boundaries into mobile micro-architectural design...',
        category: 'Wellness',
        readingTime: '4 min read',
        author: 'Elena Rostova',
        imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&auto=format&fit=crop&q=80',
        publishedAt: '2026-07-18'
      }
    ];

    for (const a of sampleArticles) {
      await ctx.db.insert("articles", a);
    }

    return { seededPods: SEEDED_PODS.length, seededUsers: DEMO_USERS.length };
  },
});
