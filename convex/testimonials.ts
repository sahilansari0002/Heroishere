import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addTestimonial = mutation({
  args: {
    name: v.string(),
    role: v.string(),
    company: v.string(),
    message: v.string(),
    rating: v.number(),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("testimonials", {
      ...args,
      image: args.image || '👤',
    });
  },
});

export const getTestimonials = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("testimonials").collect();
  },
});
