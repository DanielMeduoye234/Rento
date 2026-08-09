import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const listPods = query({
  args: {
    category: v.optional(v.string()),
    minCapacity: v.optional(v.number()),
    maxPriceCents: v.optional(v.number()),
    searchQuery: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let pods = await ctx.db.query("pods").collect();

    if (args.category && args.category !== 'all') {
      pods = pods.filter(p => p.category === args.category);
    }

    if (args.minCapacity) {
      pods = pods.filter(p => p.capacity >= args.minCapacity!);
    }

    if (args.maxPriceCents) {
      pods = pods.filter(p => p.pricing.nightlyRateCents <= args.maxPriceCents!);
    }

    if (args.searchQuery && args.searchQuery.trim().length > 0) {
      const q = args.searchQuery.toLowerCase();
      pods = pods.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.location.region.toLowerCase().includes(q)
      );
    }

    return pods;
  },
});

export const getPodBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const pod = await ctx.db
      .query("pods")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();
    return pod;
  },
});

export const getSimilarPods = query({
  args: { currentSlug: v.string() },
  handler: async (ctx, args) => {
    const pods = await ctx.db.query("pods").collect();
    return pods.filter(p => p.slug !== args.currentSlug).slice(0, 3);
  },
});

export const saveConfiguration = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const configId = await ctx.db.insert("podConfigurations", {
      ...args,
      createdAt: new Date().toISOString(),
    });
    return configId;
  },
});

export const getConfiguration = query({
  args: { id: v.id("podConfigurations") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});
