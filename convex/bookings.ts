import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const createBooking = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const now = new Date().toISOString();

    const bookingId = await ctx.db.insert("bookings", {
      bookingRef: "pending",
      customerId: args.customerId,
      customerName: args.customerName,
      customerEmail: args.customerEmail,
      podId: args.podId,
      podTitle: args.podTitle,
      podSlug: args.podSlug,
      configuration: args.configuration,
      startDate: args.startDate,
      endDate: args.endDate,
      guests: args.guests,
      deliveryAddress: args.deliveryAddress,
      quote: args.quote,
      status: 'confirmed',
      createdAt: now,
      updatedAt: now,
    });
    const refNumber = `RTO-${bookingId}`.toUpperCase();

    await ctx.db.patch(bookingId, { bookingRef: refNumber });

    await ctx.db.insert("bookingEvents", {
      bookingId,
      previousStatus: 'held',
      newStatus: 'confirmed',
      actorId: args.customerId,
      note: 'Booking successfully confirmed via test checkout',
      timestamp: now,
    });

    await ctx.db.insert("notifications", {
      userId: args.customerId,
      title: 'Booking Confirmed!',
      message: `Your booking for ${args.podTitle} (${refNumber}) has been confirmed.`,
      type: 'booking',
      read: false,
      createdAt: now,
    });

    return { bookingId, bookingRef: refNumber };
  },
});

export const getBooking = query({
  args: { id: v.id("bookings") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getBookingByRef = query({
  args: { ref: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("bookings")
      .withIndex("by_ref", (q) => q.eq("bookingRef", args.ref))
      .first();
  },
});

export const listCustomerBookings = query({
  args: { customerId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("bookings")
      .withIndex("by_customer", (q) => q.eq("customerId", args.customerId))
      .collect();
  },
});

export const listAllBookings = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("bookings").collect();
  },
});

export const updateBookingStatus = mutation({
  args: {
    bookingId: v.id("bookings"),
    newStatus: v.string(),
    actorId: v.string(),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const booking = await ctx.db.get(args.bookingId);
    if (!booking) throw new Error("Booking not found");

    const prevStatus = booking.status;
    const now = new Date().toISOString();

    await ctx.db.patch(args.bookingId, {
      status: args.newStatus,
      updatedAt: now,
    });

    await ctx.db.insert("bookingEvents", {
      bookingId: args.bookingId,
      previousStatus: prevStatus,
      newStatus: args.newStatus,
      actorId: args.actorId,
      note: args.note,
      timestamp: now,
    });

    return { success: true };
  },
});
