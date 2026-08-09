import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const checkAvailability = query({
  args: {
    podId: v.string(),
    startDate: v.string(), // YYYY-MM-DD
    endDate: v.string(),   // YYYY-MM-DD
  },
  handler: async (ctx, args) => {
    // Check existing confirmed bookings
    const bookings = await ctx.db
      .query("bookings")
      .withIndex("by_pod", (q) => q.eq("podId", args.podId))
      .collect();

    const activeBookings = bookings.filter(
      (b) => b.status !== 'cancelled' && b.status !== 'refunded'
    );

    const targetStart = new Date(args.startDate).getTime();
    const targetEnd = new Date(args.endDate).getTime();

    for (const b of activeBookings) {
      const bStart = new Date(b.startDate).getTime();
      const bEnd = new Date(b.endDate).getTime();

      // Check date overlap
      if (targetStart < bEnd && targetEnd > bStart) {
        return {
          available: false,
          reason: `Dates conflict with an existing reservation (${b.startDate} to ${b.endDate})`,
        };
      }
    }

    // Check temporary holds
    const holds = await ctx.db
      .query("temporaryHolds")
      .withIndex("by_pod_dates", (q) =>
        q.eq("podId", args.podId)
      )
      .collect();

    const nowIso = new Date().toISOString();
    const activeHolds = holds.filter(
      (h) => h.status === 'active' && h.expiresAt > nowIso
    );

    for (const h of activeHolds) {
      const hStart = new Date(h.startDate).getTime();
      const hEnd = new Date(h.endDate).getTime();

      if (targetStart < hEnd && targetEnd > hStart) {
        return {
          available: false,
          reason: 'Dates are temporarily held by another guest completing checkout.',
        };
      }
    }

    return { available: true };
  },
});

export const createTemporaryHold = mutation({
  args: {
    podId: v.string(),
    podSlug: v.string(),
    userId: v.string(),
    configurationId: v.string(),
    startDate: v.string(),
    endDate: v.string(),
    guests: v.number(),
  },
  handler: async (ctx, args) => {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 15 * 60 * 1000).toISOString(); // 15 min hold

    const holdId = await ctx.db.insert("temporaryHolds", {
      podId: args.podId,
      podSlug: args.podSlug,
      userId: args.userId,
      configurationId: args.configurationId,
      startDate: args.startDate,
      endDate: args.endDate,
      guests: args.guests,
      expiresAt,
      status: 'active',
      createdAt: now.toISOString(),
    });

    return { holdId, expiresAt };
  },
});
